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
exports.getDiffRefFloor = getDiffRefFloor;
const Constant_1 = require("../../Constant");
const diffBimObjs_1 = require("./diffBimObjs");
async function getDiffRefFloor(floorNode, floorArchi, manualAssingment) {
    const floorNodeRefObjs = await floorNode.getChildren(Constant_1.GEO_REFERENCE_RELATION);
    const structures = Object.values(floorArchi.structures).map((itm) => itm.properties);
    return (0, diffBimObjs_1.diffBimObjs)(structures, floorNodeRefObjs, manualAssingment);
}
//# sourceMappingURL=getDiffRefFloor.js.map