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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getArchi = getArchi;
const loadConfig_1 = require("../../scripts/loadConfig");
const loadBimFile_1 = require("../../scripts/loadBimFile");
const createFctGetArchi_1 = __importDefault(require("../../../createFctGetArchi"));
async function getArchi(graph, configName, bimFile, viewer) {
    // load config ny name
    const configModel = await (0, loadConfig_1.loadConfig)(graph);
    const config = configModel.getConfig(configName);
    // load BIMFILE
    const model = await (0, loadBimFile_1.loadBimFile)(bimFile, viewer);
    // get Archi
    const fct = (0, createFctGetArchi_1.default)(config.get());
    const modelArchi = await model
        .getPropertyDb()
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        .executeUserFunction(fct);
    return modelArchi;
}
//# sourceMappingURL=getArchi.js.map