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
exports.getProjectionConfig = getProjectionConfig;
const constant_1 = require("../../constant");
const ProjectionGroupConfig_1 = require("../ProjectionItem/ProjectionGroupConfig");
const utils_1 = require("../../utils");
async function getProjectionConfig(context) {
    const configNodes = await context.getChildren(constant_1.PROJECTION_CONFIG_RELATION);
    const res = [];
    for (const configNode of configNodes) {
        await (0, utils_1.waitGetServerId)(configNode);
        let projectionGroupConfig;
        // old config => add uid
        if (typeof configNode.info.uid === 'undefined') {
            projectionGroupConfig = new ProjectionGroupConfig_1.ProjectionGroupConfig(configNode.info.name.get(), configNode._server_id);
        }
        else {
            projectionGroupConfig = new ProjectionGroupConfig_1.ProjectionGroupConfig(configNode.info.name.get(), configNode._server_id, configNode.info.uid.get());
        }
        res.push(projectionGroupConfig);
    }
    return res;
}
//# sourceMappingURL=getProjectionConfig.js.map