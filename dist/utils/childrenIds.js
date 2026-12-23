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
exports.childrenIdsOf = childrenIdsOf;
/**
 * The info.id of every child of a node, on every line of spinal-model-graph. The synchronous getChildrenIds() answers
 * on a hub not converted, and with spinal-model-graph 4 on a converted hub when the node's relations are listed with
 * it (256 children or less, --graph-list-max of the hub); past that it throws SpinalGraphDataError
 * 'children-not-listed' and the ids of that relation are asked to the hub (getChildrenIdsAsync, nothing loaded).
 */
async function childrenIdsOf(node) {
    try {
        return node.getChildrenIds();
    }
    catch (error) {
        if (!error || error.code !== 'children-not-listed')
            throw error;
    }
    const ids = [];
    for (const name of node.getRelationNames()) {
        const relation = node._getRelation(name);
        if (!relation)
            continue;
        if (typeof relation.getChildrenIdsAsync === 'function')
            ids.push(...(await relation.getChildrenIdsAsync()));
        else
            ids.push(...relation.getChildrenIds());
    }
    return ids;
}
//# sourceMappingURL=childrenIds.js.map