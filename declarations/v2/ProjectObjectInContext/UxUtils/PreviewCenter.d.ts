import type { IProjectionOffset } from '../../interfaces/IProjectionOffset';
import type { TProjectionItem } from '../../interfaces';
export declare const previewItem: ((...args: Parameters<typeof _previewItem>) => ReturnType<typeof _previewItem> | undefined) & {
    cancel(): void;
    flush(): ReturnType<typeof _previewItem> | undefined;
};
declare function _previewItem(item: TProjectionItem, offset: IProjectionOffset, mode: number, viewer: Autodesk.Viewing.Viewer3D): Promise<void>;
export declare function stopPreview(viewer: Autodesk.Viewing.Viewer3D): Promise<void>;
export declare function setColorPreview(colorStr: string): void;
export declare function getColorPreview(): string;
export {};
