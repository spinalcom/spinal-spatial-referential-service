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
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidObjectManager = exports.SPATIAL_START_NODE_NAME = exports.SPATIAL_RELATION_NAME = exports.SPATIAL_START_NODE_RELATION_NAME = exports.CONTEXT_NAME = void 0;
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
exports.CONTEXT_NAME = 'Invalid';
exports.SPATIAL_START_NODE_RELATION_NAME = 'hasSpatialInvalidStartNode';
exports.SPATIAL_RELATION_NAME = 'hasSpatialInvalidNode';
exports.SPATIAL_START_NODE_NAME = 'Object invalid du' +
    ' context Spatial';
class InvalidObjectManager {
    constructor() {
        this.initialized = this.init();
    }
    async addObject(nodeId) {
        await this.initialized;
        return spinal_env_viewer_graph_service_1.SpinalGraphService.addChildInContext(this.spatialStartNode.id.get(), nodeId, this.context.info.id.get(), exports.SPATIAL_RELATION_NAME, spinal_env_viewer_graph_service_1.SPINAL_RELATION_TYPE);
    }
    init() {
        return new Promise(async (resolve) => {
            try {
                await spinal_env_viewer_graph_service_1.SpinalGraphService.waitForInitialization();
                this.context = await InvalidObjectManager.getContext();
                this.contextId = this.context.info.id.get();
                this.spatialStartNode = await this.getSpatialStartNode();
                resolve(true);
            }
            catch (e) {
                console.error(e);
                resolve(false);
            }
        });
    }
    async getSpatialStartNode() {
        const children = await spinal_env_viewer_graph_service_1.SpinalGraphService
            .getChildren(this.contextId, [exports.SPATIAL_START_NODE_RELATION_NAME]);
        for (let i = 0; i < children.length; i++) {
            if (children[i].name.get() === exports.SPATIAL_START_NODE_NAME) {
                return children[i];
            }
        }
        const startNodeId = spinal_env_viewer_graph_service_1.SpinalGraphService.createNode({ name: exports.SPATIAL_START_NODE_NAME }, undefined);
        const contextId = this.context.info.id.get();
        await spinal_env_viewer_graph_service_1.SpinalGraphService.addChildInContext(contextId, startNodeId, contextId, exports.SPATIAL_START_NODE_RELATION_NAME, spinal_env_viewer_graph_service_1.SPINAL_RELATION_TYPE);
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getNode(startNodeId);
    }
    static async getContext() {
        let context = spinal_env_viewer_graph_service_1.SpinalGraphService.getContext(exports.CONTEXT_NAME);
        if (typeof context === "undefined")
            context = await InvalidObjectManager.createContext();
        return context;
    }
    static async createContext() {
        return await spinal_env_viewer_graph_service_1.SpinalGraphService.addContext(exports.CONTEXT_NAME, 'SpinalSystem', undefined);
    }
}
exports.InvalidObjectManager = InvalidObjectManager;
//# sourceMappingURL=InvalidObjectManager.js.map