"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getIntersectionRoom = getIntersectionRoom;
const utils_1 = require("../../utils");
const getModelByModelId_1 = require("../../utils/projection/getModelByModelId");
const Constant_1 = require("../../../Constant");
const getBimObjFromBimFileId_1 = require("./getBimObjFromBimFileId");
async function getIntersectionRoom(dbId, modelId, dicoBimObjs, contextGeoId) {
    const roomRefObjModel = (0, getModelByModelId_1.getModelByModelId)(modelId);
    const bimFileId = (0, utils_1.getBimFileIdByModelId)(roomRefObjModel.id);
    const refObj = await (0, getBimObjFromBimFileId_1.getBimObjFromBimFileId)(dicoBimObjs, bimFileId, dbId);
    const rooms = await refObj.getParents(Constant_1.GEO_REFERENCE_ROOM_RELATION);
    const filteredRooms = rooms.filter((room) => {
        return (room.info.type.get() === Constant_1.GEO_ROOM_TYPE &&
            room.contextIds.has(contextGeoId));
    });
    const room = filteredRooms[0];
    return room;
}
//# sourceMappingURL=getIntersectionRoom.js.map