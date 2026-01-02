import { useEffect, useMemo, useRef, useState } from "react";
import { Layer, Line, Rect, Stage, Text, Image as KonvaImage, Transformer } from "react-konva";
import Konva from "konva";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectNode, updateNode } from "@/store/editorSlice";
import type { EditorNode } from "@/types/editor";
import { useImage } from "@/hooks/useImage";

const GRID_OPACITY = 0.2;

const getCoverCrop = (image: HTMLImageElement, frameWidth: number, frameHeight: number) => {
  if (frameWidth === 0 || frameHeight === 0) {
    return { x: 0, y: 0, width: image.width, height: image.height };
  }
  const imageRatio = image.width / image.height;
  const frameRatio = frameWidth / frameHeight;
  let cropWidth = image.width;
  let cropHeight = image.height;

  if (imageRatio > frameRatio) {
    cropHeight = image.height;
    cropWidth = cropHeight * frameRatio;
  } else {
    cropWidth = image.width;
    cropHeight = cropWidth / frameRatio;
  }

  return {
    x: (image.width - cropWidth) / 2,
    y: (image.height - cropHeight) / 2,
    width: cropWidth,
    height: cropHeight,
  };
};

function GridLayer({ width, height, size }: { width: number; height: number; size: number }) {
  const verticalLines = useMemo(
    () => Array.from({ length: Math.floor(width / size) + 1 }, (_, i) => i * size),
    [width, size]
  );
  const horizontalLines = useMemo(
    () => Array.from({ length: Math.floor(height / size) + 1 }, (_, i) => i * size),
    [height, size]
  );

  return (
    <Layer listening={false}>
      {verticalLines.map((x) => (
        <Line key={`v-${x}`} points={[x, 0, x, height]} stroke={`rgba(20, 24, 32, ${GRID_OPACITY})`} />
      ))}
      {horizontalLines.map((y) => (
        <Line key={`h-${y}`} points={[0, y, width, y]} stroke={`rgba(20, 24, 32, ${GRID_OPACITY})`} />
      ))}
    </Layer>
  );
}

function useSnap(gridSize: number, enabled: boolean) {
  return (pos: { x: number; y: number }) => {
    if (!enabled) return pos;
    return {
      x: Math.round(pos.x / gridSize) * gridSize,
      y: Math.round(pos.y / gridSize) * gridSize,
    };
  };
}

function ImageNode({
  node,
  onSelect,
  onChange,
  snap,
  setRef,
}: {
  node: EditorNode;
  onSelect: () => void;
  onChange: (changes: Partial<EditorNode>) => void;
  snap: (pos: { x: number; y: number }) => { x: number; y: number };
  setRef: (node: Konva.Node | null) => void;
}) {
  const image = useImage(node.src);
  const shapeRef = useRef<Konva.Image>(null);
  const crop = useMemo(() => {
    if (!image || node.fit !== "cover") return undefined;
    return getCoverCrop(image, node.width, node.height);
  }, [image, node.fit, node.width, node.height]);

  useEffect(() => {
    if (!shapeRef.current) return;
    if (!node.filters) return;
    shapeRef.current.cache();
    shapeRef.current.filters([Konva.Filters.Brighten, Konva.Filters.Contrast, Konva.Filters.HSL]);
    shapeRef.current.brightness(node.filters.brightness);
    shapeRef.current.contrast(node.filters.contrast);
    shapeRef.current.saturation(node.filters.saturation);
    shapeRef.current.getLayer()?.batchDraw();
  }, [node.filters, image]);

  return (
    <KonvaImage
      ref={(value) => {
        shapeRef.current = value;
        setRef(value);
      }}
      image={image ?? undefined}
      crop={crop}
      x={node.x}
      y={node.y}
      width={node.width}
      height={node.height}
      rotation={node.rotation}
      scaleX={node.scaleX}
      scaleY={node.scaleY}
      opacity={node.opacity}
      visible={node.visible}
      draggable={!node.locked}
      onClick={onSelect}
      onTap={onSelect}
      dragBoundFunc={snap}
      onDragEnd={(event) => {
        onChange({ x: event.target.x(), y: event.target.y() });
      }}
      onTransformEnd={() => {
        const ref = shapeRef.current;
        if (!ref) return;
        const scaleX = ref.scaleX();
        const scaleY = ref.scaleY();
        ref.scaleX(1);
        ref.scaleY(1);
        onChange({
          x: ref.x(),
          y: ref.y(),
          rotation: ref.rotation(),
          scaleX: node.scaleX * scaleX,
          scaleY: node.scaleY * scaleY,
          width: Math.max(20, ref.width() * scaleX),
          height: Math.max(20, ref.height() * scaleY),
        });
      }}
      listening={node.visible}
    />
  );
}

function TextNode({
  node,
  onSelect,
  onChange,
  snap,
  setRef,
}: {
  node: EditorNode;
  onSelect: () => void;
  onChange: (changes: Partial<EditorNode>) => void;
  snap: (pos: { x: number; y: number }) => { x: number; y: number };
  setRef: (node: Konva.Node | null) => void;
}) {
  const shapeRef = useRef<Konva.Text>(null);

  return (
    <Text
      ref={(value) => {
        shapeRef.current = value;
        setRef(value);
      }}
      text={node.text}
      x={node.x}
      y={node.y}
      width={node.width}
      height={node.height}
      rotation={node.rotation}
      scaleX={node.scaleX}
      scaleY={node.scaleY}
      opacity={node.opacity}
      visible={node.visible}
      draggable={!node.locked}
      fontSize={node.fontSize}
      fontFamily={node.fontFamily}
      fill={node.fill}
      align={node.align}
      onClick={onSelect}
      onTap={onSelect}
      dragBoundFunc={snap}
      onDragEnd={(event) => onChange({ x: event.target.x(), y: event.target.y() })}
      onTransformEnd={() => {
        const ref = shapeRef.current;
        if (!ref) return;
        const scaleX = ref.scaleX();
        const scaleY = ref.scaleY();
        ref.scaleX(1);
        ref.scaleY(1);
        onChange({
          x: ref.x(),
          y: ref.y(),
          rotation: ref.rotation(),
          scaleX: node.scaleX * scaleX,
          scaleY: node.scaleY * scaleY,
          width: Math.max(20, ref.width() * scaleX),
          height: Math.max(20, ref.height() * scaleY),
        });
      }}
      listening={node.visible}
    />
  );
}

export function EditorCanvas({ stageRef }: { stageRef?: React.RefObject<Konva.Stage> }) {
  const dispatch = useAppDispatch();
  const { canvas, grid, nodes, selectedId } = useAppSelector((state) => state.editor);
  const transformerRef = useRef<Konva.Transformer>(null);
  const nodeRefs = useRef<Record<string, Konva.Node>>({});
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const stageScale = useMemo(() => {
    if (!containerSize.width || !containerSize.height) return 1;
    const scale = Math.min(containerSize.width / canvas.width, containerSize.height / canvas.height, 1);
    return Number.isFinite(scale) ? scale : 1;
  }, [containerSize, canvas.width, canvas.height]);

  const stageWidth = canvas.width * stageScale;
  const stageHeight = canvas.height * stageScale;

  const snap = useSnap(grid.size, grid.snap && grid.enabled);

  useEffect(() => {
    const transformer = transformerRef.current;
    if (!transformer) return;
    if (!selectedId) {
      transformer.nodes([]);
      transformer.getLayer()?.batchDraw();
      return;
    }
    const selectedNode = nodeRefs.current[selectedId];
    if (selectedNode) {
      transformer.nodes([selectedNode]);
      transformer.getLayer()?.batchDraw();
    }
  }, [selectedId, nodes]);

  const handleSelect = (id: string) => dispatch(selectNode(id));

  const updateNodeHandler = (id: string, changes: Partial<EditorNode>) => {
    dispatch(updateNode({ id, changes }));
  };

  return (
    <div
      ref={containerRef}
      className="flex min-h-[360px] w-full items-center justify-center overflow-auto rounded-2xl border border-ink/10 bg-white/70 p-3 shadow-soft md:min-h-[520px] md:p-6"
    >
      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        scaleX={stageScale}
        scaleY={stageScale}
        onMouseDown={(event) => {
          if (event.target === event.target.getStage()) {
            dispatch(selectNode(null));
          }
        }}
      >
        <Layer>
          <Rect width={canvas.width} height={canvas.height} fill={canvas.background} cornerRadius={12} />
        </Layer>
        {grid.enabled && <GridLayer width={canvas.width} height={canvas.height} size={grid.size} />}
        <Layer>
          {nodes.map((node) =>
            node.type === "image" ? (
              <ImageNode
                key={node.id}
                node={node}
                onSelect={() => handleSelect(node.id)}
                onChange={(changes) => updateNodeHandler(node.id, changes)}
                snap={snap}
                setRef={(value) => {
                  if (value) nodeRefs.current[node.id] = value;
                }}
              />
            ) : (
              <TextNode
                key={node.id}
                node={node}
                onSelect={() => handleSelect(node.id)}
                onChange={(changes) => updateNodeHandler(node.id, changes)}
                snap={snap}
                setRef={(value) => {
                  if (value) nodeRefs.current[node.id] = value;
                }}
              />
            )
          )}
          <Transformer
            ref={transformerRef}
            rotateEnabled
            enabledAnchors={["top-left", "top-right", "bottom-left", "bottom-right", "middle-left", "middle-right"]}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20 || newBox.height < 20) {
                return oldBox;
              }
              return newBox;
            }}
          />
        </Layer>
      </Stage>
    </div>
  );
}
