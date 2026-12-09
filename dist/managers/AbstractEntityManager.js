"use strict";
/*
 * Copyright 2020 SpinalCom - www.spinalcom.com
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
exports.AbstractEntityManager = void 0;
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
const InvalidObjectManager_1 = require("./InvalidObjectManager");
const spinal_env_viewer_plugin_documentation_service_1 = require("spinal-env-viewer-plugin-documentation-service");
const spinal_env_viewer_context_geographic_service_1 = __importDefault(require("spinal-env-viewer-context-geographic-service"));
const InvalidManager = new InvalidObjectManager_1.InvalidObjectManager();
class AbstractEntityManager {
    constructor() {
        this.invalidObjectManager = new InvalidObjectManager_1.InvalidObjectManager();
    }
    /**
     * add a new entity to the parent if the entity is not already present
     * @param contextId {string}
     * @param parentId {string}
     * @param childId {string}
     * @param relationName {string}
     * @param relationType {string}
     */
    async addChild(contextId, parentId, childId, relationName, relationType) {
        const parentChild = await spinal_env_viewer_graph_service_1.SpinalGraphService.getChildren(parentId, [relationName]);
        if (typeof parentChild !== 'undefined')
            for (let i = 0; i < parentChild.length; i++) {
                const brother = parentChild[i];
                if (brother.id.get() === childId)
                    return brother;
            }
        return spinal_env_viewer_graph_service_1.SpinalGraphService.addChildInContext(parentId, childId, contextId, relationName, relationType).then((node) => spinal_env_viewer_graph_service_1.SpinalGraphService.getNode(node.info.id.get()));
    }
    /**
     * Delete the entity
     * @param entityId {string} id of the entity
     * @returns true if the entity has been deleted false otherwise
     */
    async delete(entityId) {
        const roomNode = await spinal_env_viewer_graph_service_1.SpinalGraphService.getNodeAsync(entityId);
        const parent = await this.getParents(roomNode);
        if (typeof parent === 'undefined')
            return false;
        const removed = await spinal_env_viewer_graph_service_1.SpinalGraphService.removeChild(parent.info.id.get(), entityId, spinal_env_viewer_context_geographic_service_1.default.constants.ROOM_RELATION, spinal_env_viewer_graph_service_1.SPINAL_RELATION_TYPE);
        await this.invalidObjectManager.addObject(entityId);
        return removed;
    }
    addBimObject(contextId, parentId, dbId, objectName, model) {
        // @ts-ignore
        window.spinal.BimObjectService.addBIMObject(contextId, parentId, dbId, objectName, model);
    }
    addReferenceObject(parentId, dbId, name, model) {
        // @ts-ignore
        window.spinal.BimObjectService.addReferenceObject(parentId, dbId, name, model);
    }
    /**
     * Add all the attribute of $attribute to the node
     * @param node
     * @param attributes
     * @param properties
     */
    async addAttribute(node, attributes) {
        let proms = [];
        let category = await spinal_env_viewer_plugin_documentation_service_1.serviceDocumentation.getCategoryByName(node, 'Spatial');
        if (typeof category === 'undefined') {
            category = await spinal_env_viewer_plugin_documentation_service_1.serviceDocumentation.addCategoryAttribute(node, 'Spatial');
        }
        for (let i = 0; i < attributes.length; i++) {
            const prop = attributes[i];
            proms.push(spinal_env_viewer_plugin_documentation_service_1.serviceDocumentation.addAttributeByCategory(node, category, prop.name, prop.value));
        }
        return Promise.all(proms);
    }
    /**
     * Get the entity for entityId
     * @param entityId {string} id of the entity
     * @returns  the entity if found undefined otherwise
     */
    get(entityId) {
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getNodeAsync(entityId);
    }
    getPropertyValueByName(properties, name) {
        for (let i = 0; i < properties.length; i++) {
            if (properties[i].name.toLowerCase() === name.toLowerCase())
                return properties[i].value;
        }
        return undefined;
    }
    getByExternalId(externalId, parentId, relationName) {
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getChildren(parentId, [relationName]).then((children) => {
            if (typeof children === 'undefined')
                return undefined;
            for (let i = 0; i < children.length; i++) {
                if (children[i].hasOwnProperty('externalId') &&
                    children[i].externalId.get() === externalId)
                    return children[i];
            }
            return undefined;
        });
    }
}
exports.AbstractEntityManager = AbstractEntityManager;
//# sourceMappingURL=AbstractEntityManager.js.map