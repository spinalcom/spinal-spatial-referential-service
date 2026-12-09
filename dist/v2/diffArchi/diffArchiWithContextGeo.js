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
exports.diffArchiWithContextGeo = diffArchiWithContextGeo;
const diffFloorWithContext_1 = require("./diffFloorWithContext");
const utils_1 = require("../utils");
const mergeManualAssignArchiFloor_1 = require("./mergeManualAssignArchiFloor");
async function diffArchiWithContextGeo(archiData, buildingServerId, manualAssingment) {
    const graph = (0, utils_1.getGraph)();
    const contextGeo = await (0, utils_1.getContextSpatial)(graph);
    const data = await (0, mergeManualAssignArchiFloor_1.mergeManualAssignArchiFloor)(archiData, manualAssingment, contextGeo);
    const archiDataRes = [];
    for (const floorArchi of data) {
        const diff = await (0, diffFloorWithContext_1.diffFloorWithContext)(floorArchi, contextGeo, manualAssingment);
        archiDataRes.push({ diff, floorArchi });
    }
    return archiDataRes;
}
//# sourceMappingURL=diffArchiWithContextGeo.js.map