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
exports.updateBimObjectFromBimFileId = updateBimObjectFromBimFileId;
const Constant_1 = require("../../Constant");
const getBimContextByBimFileId_1 = require("../utils/getBimContextByBimFileId");
const getExternalIdMapping_1 = require("../utils/getExternalIdMapping");
async function updateBimObjectFromBimFileId(bimFileId, model, updateBimobjectsName, updateBimobjectsDbid) {
    if (!updateBimobjectsName && !updateBimobjectsDbid)
        return;
    const bimContext = await (0, getBimContextByBimFileId_1.getBimContextByBimFileId)(bimFileId);
    if (typeof bimContext === 'undefined')
        throw new Error('No BimOject found with this bimFileId');
    const map = await (0, getExternalIdMapping_1.getExternalIdMapping)(model);
    const bimobjs = await bimContext.getChildren(Constant_1.GEO_EQUIPMENT_RELATION);
    const promises = [];
    for (const bimobj of bimobjs) {
        if (bimobj.info.bimFileId.get() === bimFileId) {
            const dbid = map[bimobj.info.externalId.get()];
            if (dbid) {
                if (updateBimobjectsDbid)
                    bimobj.info.dbid.set(dbid);
                if (updateBimobjectsName)
                    updateName(model, dbid, bimobj);
            }
            else
                bimobj.info.dbid.set(-1);
        }
    }
    // 20s timeout
    await Promise.race([Promise.all(promises), timeout(20000)]);
}
function timeout(ms) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            reject();
        }, ms);
    });
}
function updateName(model, dbid, bimobj) {
    return new Promise((resolve) => {
        model.getProperties(dbid, (prop) => {
            if (prop === null || prop === void 0 ? void 0 : prop.name) {
                bimobj.info.name.set(prop.name);
            }
            resolve();
        });
    });
}
//# sourceMappingURL=updateBimObjectFromBimFileId.js.map