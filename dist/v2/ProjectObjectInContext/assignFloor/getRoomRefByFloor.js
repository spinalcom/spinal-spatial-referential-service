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
exports.getRoomRefByFloor = getRoomRefByFloor;
const Constant_1 = require("../../../Constant");
const getModelByBimFileIdLoaded_1 = require("../../utils/projection/getModelByBimFileIdLoaded");
const getRoomRef_1 = require("../projection/getRoomRef");
const utils_1 = require("../../utils");
async function getRoomRefByFloor() {
    const graph = (0, utils_1.getGraph)();
    const context = await (0, utils_1.getContextSpatial)(graph);
    const result = {};
    const floorRelNames = [
        Constant_1.GEO_SITE_RELATION,
        Constant_1.GEO_BUILDING_RELATION,
        Constant_1.GEO_FLOOR_RELATION,
        Constant_1.GEO_ZONE_RELATION,
    ];
    const roomRelNames = [Constant_1.GEO_ROOM_RELATION, Constant_1.GEO_ZONE_RELATION];
    // get floor
    const floors = await context.find(floorRelNames, (node) => {
        return node.getType().get() === Constant_1.GEO_FLOOR_TYPE;
    });
    for (const floor of floors) {
        (0, utils_1.addNodeGraphService)(floor);
        const resFloor = [];
        result[floor.info.id.get()] = resFloor;
        // get rooms nodes
        const rooms = await floor.find(roomRelNames, (node) => {
            return node.getType().get() === Constant_1.GEO_ROOM_TYPE;
        });
        const refObjsProm = rooms.map((room) => {
            return room.getChildren([Constant_1.GEO_REFERENCE_ROOM_RELATION]);
        });
        const refObjs = await Promise.all(refObjsProm);
        // merge result by model
        for (const refs of refObjs) {
            for (const ref of refs) {
                if (ref.getType().get() === Constant_1.GEO_EQUIPMENT_TYPE) {
                    const bimFileId = ref.info.bimFileId.get();
                    const model = (0, getModelByBimFileIdLoaded_1.getModelByBimFileIdLoaded)(bimFileId);
                    if (model) {
                        const dbId = ref.info.dbid.get();
                        (0, getRoomRef_1.pushToAggregateSetDbidByModel)(resFloor, dbId, model);
                    }
                }
            }
        }
    }
    return result;
}
//# sourceMappingURL=getRoomRefByFloor.js.map