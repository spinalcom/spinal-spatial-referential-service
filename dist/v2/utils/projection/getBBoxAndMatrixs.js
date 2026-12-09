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
exports.getBBoxAndMatrixs = getBBoxAndMatrixs;
const getModelByModelId_1 = require("./getModelByModelId");
const getBBoxAndMatrix_1 = require("./getBBoxAndMatrix");
async function getBBoxAndMatrixs(current, viewer) {
    const prom = [];
    for (const item of current.itemToShow) {
        if (typeof item.meshs === 'undefined' || typeof item.bbox === 'undefined') {
            const model = (0, getModelByModelId_1.getModelByModelId)(item.modelId);
            prom.push((0, getBBoxAndMatrix_1.getBBoxAndMatrix)(item.dbId, model, viewer).then(({ matrixWorld, bbox }) => {
                item.matrixWorld = matrixWorld;
                item.bbox = bbox;
            }));
        }
    }
    await Promise.all(prom);
}
//# sourceMappingURL=getBBoxAndMatrixs.js.map