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
exports.getPropPath = getPropPath;
const getBulkProperties_1 = require("./getBulkProperties");
async function getPropPath(dbId, model) {
    var _a;
    const res = [];
    const tree = model.getInstanceTree();
    const rootId = tree.nodeAccess.rootId;
    let currentDbId = dbId;
    while (currentDbId != rootId) {
        const props = await (0, getBulkProperties_1.getBulkProperties)(model, [currentDbId], {
            propFilter: ['name', 'externalId', 'parent'],
        });
        const prop = props[0];
        res.push(prop.name);
        const p = prop.properties.find((p) => p.attributeName === 'parent');
        if (!p)
            return undefined;
        currentDbId = parseInt((_a = p.displayValue) === null || _a === void 0 ? void 0 : _a.toString());
    }
    return res.reverse();
}
//# sourceMappingURL=getPropPath.js.map