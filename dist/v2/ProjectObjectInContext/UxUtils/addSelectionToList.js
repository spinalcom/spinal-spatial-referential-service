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
exports.addSelectionToList = addSelectionToList;
const getBulkProperties_1 = require("../../utils/projection/getBulkProperties");
const addProjectItem_1 = require("./addProjectItem");
async function addSelectionToList(list, stopAtLeaf, aproximateByLevel, viewer) {
    const aggregateSelection = viewer.getAggregateSelection();
    for (const select of aggregateSelection) {
        const props = await (0, getBulkProperties_1.getBulkProperties)(select.model, select.selection);
        const prom = [];
        for (const prop of props) {
            prom.push((0, addProjectItem_1.addProjectItem)(list, prop, stopAtLeaf, aproximateByLevel));
        }
        await Promise.all(prom);
    }
}
//# sourceMappingURL=addSelectionToList.js.map