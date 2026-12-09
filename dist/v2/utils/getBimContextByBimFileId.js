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
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBimContextByBimFileId = getBimContextByBimFileId;
const spinal_model_graph_1 = require("spinal-model-graph");
const spinal_model_graph_2 = require("spinal-model-graph");
const getBimFileByBimFileId_1 = require("./getBimFileByBimFileId");
const constant_1 = require("../constant");
const createBimContextIt = new Map();
async function getBimContextByBimFileId(bimFileId, doCreate = false) {
    const bimFile = await (0, getBimFileByBimFileId_1.getBimFileByBimFileId)(bimFileId);
    const bimContexts = await bimFile.getChildren(constant_1.BIMCONTEXT_RELATION_NAME);
    if (bimContexts.length > 0) {
        return bimContexts[0];
    }
    if (doCreate === true) {
        let it = createBimContextIt.get(bimFileId);
        if (!it) {
            it = _createBimContext(bimFile);
            createBimContextIt.set(bimFileId, it);
        }
        return (await it.next()).value;
    }
}
async function* _createBimContext(bimFile) {
    const bimContext = new spinal_model_graph_1.SpinalNode('BIMContext', 'SpinalNode');
    await bimFile.addChild(bimContext, constant_1.BIMCONTEXT_RELATION_NAME, spinal_model_graph_2.SPINAL_RELATION_PTR_LST_TYPE);
    while (true) {
        yield bimContext;
    }
}
//# sourceMappingURL=getBimContextByBimFileId.js.map