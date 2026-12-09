"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getBimObjsOfBimFileId = getBimObjsOfBimFileId;
const utils_1 = require("../../utils");
const Constant_1 = require("../../../Constant");
async function getBimObjsOfBimFileId(dico, bimFileId) {
    const _bimObjs = dico[bimFileId];
    if (_bimObjs)
        return _bimObjs;
    const bimContext = await (0, utils_1.getBimContextByBimFileId)(bimFileId);
    const bimObjs = await bimContext.getChildren(Constant_1.GEO_EQUIPMENT_RELATION);
    dico[bimFileId] = bimObjs;
    return bimObjs;
}
//# sourceMappingURL=getBimObjsOfBimFileId.js.map