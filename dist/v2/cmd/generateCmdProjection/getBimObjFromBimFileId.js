"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBimObjFromBimFileId = getBimObjFromBimFileId;
const getBimObjsOfBimFileId_1 = require("./getBimObjsOfBimFileId");
async function getBimObjFromBimFileId(dico, bimFileId, bimObjectDbId) {
    const bimObjs = await (0, getBimObjsOfBimFileId_1.getBimObjsOfBimFileId)(dico, bimFileId);
    for (const bimObj of bimObjs) {
        if (bimObj.info.dbid.get() === bimObjectDbId) {
            return bimObj;
        }
    }
}
//# sourceMappingURL=getBimObjFromBimFileId.js.map