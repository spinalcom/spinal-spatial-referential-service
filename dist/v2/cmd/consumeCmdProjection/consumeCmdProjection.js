"use strict";
/*
 * Copyright 2023 SpinalCom - www.spinalcom.com
 *
 * This file is part of SpinalCore.
 *
 * Please read all of the following terms and conditions
 * of the Free Software license Agreement ("Agreement")
 * carefully.
 *
 * This Agreement is a legally binding contract between
 * the Licensee (as defined below) and SpinalCom that
 * sets forth the terms and conditions that govern your
 * use of the Program. By installing and/or using the
 * Program, you agree to abide by all the terms and
 * conditions stated or referenced herein.
 *
 * If you do not agree to abide by these terms and
 * conditions, do not demonstrate your acceptance and do
 * not install or use the Program.
 * You should have received a copy of the license along
 * with this file. If not, see
 * <http://resources.spinalcom.com/licenses.pdf>.
 */
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.consumeCmdProjection = consumeCmdProjection;
const spinal_model_graph_1 = require("spinal-model-graph");
const utils_1 = require("../../utils");
const Constant_1 = require("../../../Constant");
const spinal_env_viewer_context_geographic_service_1 = require("spinal-env-viewer-context-geographic-service");
const spinal_env_viewer_plugin_documentation_service_1 = require("spinal-env-viewer-plugin-documentation-service");
const consumeBatch_1 = require("../../../utils/consumeBatch");
const lodash_throttle_1 = __importDefault(require("lodash.throttle"));
async function consumeCmdProjection(cmds, nodeId, contextId, callbackProg, consumeBatchSize = 20) {
    const contextGeneration = (0, utils_1.getRealNode)(contextId);
    const nodeGeneration = (0, utils_1.getRealNode)(nodeId);
    const warnNodeGen = getOrCreateGenOutNode(contextGeneration, nodeGeneration, 'warn');
    const errorNodeGen = getOrCreateGenOutNode(contextGeneration, nodeGeneration, 'error');
    const dico = {};
    const graph = (0, utils_1.getGraph)();
    const contextGeo = await (0, utils_1.getContextSpatial)(graph);
    const cb = (0, lodash_throttle_1.default)(callbackProg, 100);
    recordDico(dico, contextGeo);
    await contextGeo.find([
        Constant_1.GEO_SITE_RELATION,
        Constant_1.GEO_BUILDING_RELATION,
        Constant_1.GEO_FLOOR_RELATION,
        Constant_1.GEO_ROOM_RELATION,
        Constant_1.GEO_ZONE_RELATION,
    ], (node) => {
        if (node.info.type.get() === Constant_1.GEO_ROOM_TYPE) {
            recordDico(dico, node);
            return true;
        }
        return false;
    });
    if (callbackProg)
        callbackProg(10);
    const totalIteration = cmds.reduce((acc, cmd) => {
        return acc + cmd.data.length;
    }, 0);
    const proms = [];
    let totalIt = 0;
    for (let idx = 0; idx < cmds.length; idx++) {
        const cmd = cmds[idx];
        const bimContext = await getBimContext(dico, cmd.bimFileId);
        const bimobjs = await bimContext.getChildren(Constant_1.GEO_EQUIPMENT_RELATION);
        if (isCmdProj(cmd)) {
            proms.push(consumeCmdProj.bind(this, dico, cmd, contextGeo, () => {
                cb((++totalIt / totalIteration) * 90 + 10);
            }, bimContext, bimobjs, warnNodeGen, contextGeneration));
        }
        else {
            proms.push(consumeCmdMissingProj.bind(this, errorNodeGen, contextGeo, cmd, bimContext, bimobjs, contextGeneration, () => {
                cb((++totalIt / totalIteration) * 90 + 10);
            }));
        }
    }
    await (0, consumeBatch_1.consumeBatch)(proms, consumeBatchSize);
}
async function* getOrCreateGenOutNode(contextGeneration, nodeGeneration, type) {
    let resNode;
    const nodes = await nodeGeneration.getChildrenInContext(contextGeneration);
    for (const node of nodes) {
        if (type === 'warn' && node.info.name.get() === 'warn') {
            resNode = node;
        }
        else if (type === 'error' && node.info.name.get() === 'error') {
            resNode = node;
        }
    }
    if (!resNode) {
        resNode = new spinal_model_graph_1.SpinalNode(type, `GenerationContextType`);
        nodeGeneration.addChildInContext(resNode, 'hasGenerationContextType', spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE, contextGeneration);
    }
    while (true) {
        const children = await resNode.getChildrenInContext(contextGeneration);
        yield { node: resNode, children };
    }
}
async function consumeCmdMissingProj(errorGen, contextGeo, cmd, bimContext, bimobjs, contextGeneration, callbackProg) {
    if (spinal.SHOW_LOG_GENERATION)
        console.log('consumeCmdMissingProj', cmd);
    const nodeGeneration = (await errorGen.next()).value;
    for (const obj of cmd.data) {
        if (spinal.SHOW_LOG_GENERATION)
            console.log(' => ', obj);
        let child = nodeGeneration.children.find((node) => node.info.externalId.get() === obj.externalId);
        if (child) {
            updateBimObjInfo(child, obj.name, obj.dbid, cmd.bimFileId, obj.externalId);
        }
        else {
            child = await createOrUpdateBimObj(bimContext, bimobjs, cmd.bimFileId, obj.name, obj.dbid, obj.externalId);
            await nodeGeneration.node.addChildInContext(child, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE, contextGeneration);
            await updateRevitCategory(child, obj.revitCat, obj.centerPos);
        }
        await removeOtherParents(child, contextGeo, '');
        await removeOtherParents(child, contextGeneration, nodeGeneration.node.info.id.get());
        await (0, utils_1.waitGetServerId)(child);
        if (callbackProg)
            callbackProg();
    }
}
async function consumeCmdProj(dico, cmd, contextGeo, callbackProg, bimContext, bimobjs, warnGen, contextGeneration) {
    if (spinal.SHOW_LOG_GENERATION)
        console.log('consumeCmdProj', cmd);
    const parentNode = await getFromDico(dico, cmd.pNId);
    if (!parentNode)
        throw new Error(`ParentId for ${cmd.type} not found.`);
    const children = await parentNode.getChildrenInContext(contextGeo);
    for (const obj of cmd.data) {
        if (spinal.SHOW_LOG_GENERATION)
            console.log(' => ', obj);
        let child = children.find((node) => node.info.externalId.get() === obj.externalId);
        if (child) {
            updateBimObjInfo(child, obj.name, obj.dbid, cmd.bimFileId, obj.externalId);
        }
        else {
            child = await createOrUpdateBimObj(bimContext, bimobjs, cmd.bimFileId, obj.name, obj.dbid, obj.externalId);
            await parentNode.addChildInContext(child, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE, contextGeo);
        }
        await removeOtherParents(child, contextGeo, parentNode.info.id.get());
        await removeOtherParents(child, contextGeneration, '');
        await updateRevitCategory(child, obj.revitCat, obj.centerPos);
        if (obj.flagWarining) {
            const nodeGeneration = (await warnGen.next()).value;
            let childGen = nodeGeneration.children.find((node) => node.info.externalId.get() === obj.externalId);
            if (!childGen) {
                childGen = await createOrUpdateBimObj(bimContext, bimobjs, cmd.bimFileId, obj.name, obj.dbid, obj.externalId);
                await nodeGeneration.node.addChildInContext(childGen, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE, contextGeneration);
            }
            await removeOtherParents(child, contextGeneration, nodeGeneration.node.info.id.get());
        }
        await (0, utils_1.waitGetServerId)(child);
        if (callbackProg)
            callbackProg();
    }
}
async function updateRevitCategory(child, revitCat, centerPos) {
    if (!revitCat)
        return;
    let cat = await spinal_env_viewer_plugin_documentation_service_1.attributeService.getCategoryByName(child, 'Spatial');
    if (!cat) {
        cat = await spinal_env_viewer_plugin_documentation_service_1.attributeService.addCategoryAttribute(child, 'Spatial');
    }
    const attrsFromNode = await spinal_env_viewer_plugin_documentation_service_1.attributeService.getAttributesByCategory(child, cat);
    const revitCatAttr = attrsFromNode.find((itm) => itm.label.get() === 'revit_category');
    if (revitCatAttr) {
        revitCatAttr.value.set(revitCat);
    }
    else {
        spinal_env_viewer_plugin_documentation_service_1.attributeService.addAttributeByCategory(child, cat, 'revit_category', revitCat, '', '');
    }
    if (centerPos) {
        const centerPosAttr = attrsFromNode.find((itm) => itm.label.get() === 'XYZ center');
        if (centerPosAttr) {
            centerPosAttr.value.set(centerPos);
        }
        else {
            spinal_env_viewer_plugin_documentation_service_1.attributeService.addAttributeByCategory(child, cat, 'XYZ center', centerPos, '', '');
        }
    }
}
async function removeOtherParents(child, context, parentNodeId) {
    var _a;
    const parents = await child.getParentsInContext(context);
    const toRm = [];
    try {
        for (const otherParent of parents) {
            if (otherParent.info.id.get() !== parentNodeId) {
                toRm.push(otherParent);
            }
        }
        for (const obj of toRm) {
            if ((_a = obj.children.LstPtr) === null || _a === void 0 ? void 0 : _a[Constant_1.GEO_EQUIPMENT_RELATION]) {
                try {
                    await obj.removeChild(child, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_LST_PTR_TYPE);
                }
                catch (e) {
                    await obj.removeChild(child, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE);
                }
            }
            else {
                await obj.removeChild(child, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE);
            }
        }
    }
    catch (error) {
        console.error(error);
        console.log('trying to removeOtherParents', {
            child,
            context,
            parentNodeId,
        });
    }
}
function recordDico(dico, node) {
    dico[node.info.id.get()] = Promise.resolve(node);
}
function getFromDico(dico, id) {
    return dico[id];
}
function isCmdProj(item) {
    return item.type === 'CmdProjection';
}
async function getBimContext(dico, bimFileId) {
    const bimContext = getFromDico(dico, bimFileId);
    if (bimContext)
        return bimContext;
    dico[bimFileId] = new Promise((resolve, reject) => {
        (0, utils_1.getBimContextByBimFileId)(bimFileId, true)
            .then((bimContext) => resolve(bimContext))
            .catch(reject);
    });
    return getFromDico(dico, bimFileId);
}
async function createOrUpdateBimObj(bimContext, bimobjs, bimFileId, name, dbid, externalId) {
    var _a, _b;
    if (externalId) {
        for (const bimObj of bimobjs) {
            if (externalId === ((_a = bimObj.info.externalId) === null || _a === void 0 ? void 0 : _a.get())) {
                updateBimObjInfo(bimObj, name, dbid, bimFileId, externalId);
                return bimObj;
            }
        }
    }
    for (const bimObj of bimobjs) {
        if (dbid === ((_b = bimObj.info.dbid) === null || _b === void 0 ? void 0 : _b.get())) {
            updateBimObjInfo(bimObj, name, dbid, bimFileId, externalId);
            return bimObj;
        }
    }
    const bimObj = new spinal_model_graph_1.SpinalNode(name, spinal_env_viewer_context_geographic_service_1.EQUIPMENT_TYPE);
    updateBimObjInfo(bimObj, name, dbid, bimFileId, externalId);
    return bimContext.addChild(bimObj, Constant_1.GEO_EQUIPMENT_RELATION, spinal_model_graph_1.SPINAL_RELATION_PTR_LST_TYPE);
}
function updateBimObjInfo(bimObj, name, dbid, bimFileId, externalId) {
    (0, utils_1.updateInfoByKey)(bimObj, 'name', name);
    (0, utils_1.updateInfoByKey)(bimObj, 'dbid', dbid);
    (0, utils_1.updateInfoByKey)(bimObj, 'bimFileId', bimFileId);
    (0, utils_1.updateInfoByKey)(bimObj, 'externalId', externalId);
}
//# sourceMappingURL=consumeCmdProjection.js.map