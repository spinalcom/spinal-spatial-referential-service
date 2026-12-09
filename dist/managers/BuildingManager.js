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
exports.BuildingManager = void 0;
const AbstractEntityManager_1 = require("./AbstractEntityManager");
const spinal_env_viewer_graph_service_1 = require("spinal-env-viewer-graph-service");
const spinal_env_viewer_context_geographic_service_1 = __importDefault(require("spinal-env-viewer-context-geographic-service"));
const spinal_models_building_elements_1 = require("spinal-models-building-elements");
class BuildingManager extends AbstractEntityManager_1.AbstractEntityManager {
    constructor() {
        super();
    }
    async create(name, info, attributes) {
        let nodeId = spinal_env_viewer_graph_service_1.SpinalGraphService.createNode({
            name: name,
            type: spinal_env_viewer_context_geographic_service_1.default.constants.BUILDING_TYPE
        }, new spinal_models_building_elements_1.AbstractElement(name));
        await this.addAttribute(spinal_env_viewer_graph_service_1.SpinalGraphService.getRealNode(nodeId), attributes);
        return spinal_env_viewer_graph_service_1.SpinalGraphService.getNode(nodeId);
    }
    async getParents(node) {
        let parents = await node.getParents();
        for (let i = 0; i < parents.length; i++) {
            if (parents[i].info.type.get() === spinal_env_viewer_context_geographic_service_1.default.constants.CONTEXT_TYPE)
                return parents[i];
        }
        return undefined;
    }
    update(entityId, info) {
        return undefined;
    }
}
exports.BuildingManager = BuildingManager;
//# sourceMappingURL=BuildingManager.js.map