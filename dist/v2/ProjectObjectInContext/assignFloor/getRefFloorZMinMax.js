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
exports.getRefFloorZMinMax = getRefFloorZMinMax;
const getFragIds_1 = require("../../utils/getFragIds");
const getWorldBoundingBox_1 = require("../../utils/getWorldBoundingBox");
async function getRefFloorZMinMax(data) {
    var _a;
    const record = {};
    for (const id in data) {
        const promise = [];
        let min = null;
        for (const { dbId: dbids, model } of data[id]) {
            for (const dbid of dbids) {
                promise.push(getMinZ(dbid, model));
            }
        }
        const p = await Promise.all(promise);
        for (const z of p) {
            if (!isNaN(z) && (min === null || z < min))
                min = z;
        }
        const res = { min, max: null, floorId: id, distance: null };
        record[id] = res;
    }
    const tmp = [];
    for (const floorName in record) {
        tmp.push(record[floorName]);
    }
    tmp.sort((a, b) => {
        return a.min - b.min;
    });
    for (let idx = 0; idx < tmp.length; idx++) {
        const itm = tmp[idx];
        itm.max = ((_a = tmp[idx + 1]) === null || _a === void 0 ? void 0 : _a.min) || null;
        if (itm.max !== null) {
            tmp[idx].distance = itm.max - itm.min;
        }
    }
    const result = {};
    for (const itm of tmp) {
        result[itm.floorId] = itm;
    }
    return result;
}
async function getMinZ(dbid, model) {
    try {
        const fragIds = await (0, getFragIds_1.getFragIds)(dbid, model);
        const bbox = (0, getWorldBoundingBox_1.getWorldBoundingBox)(fragIds, model);
        return bbox.min.z;
    }
    catch (error) {
        console.error(error);
        return NaN;
    }
}
//# sourceMappingURL=getRefFloorZMinMax.js.map