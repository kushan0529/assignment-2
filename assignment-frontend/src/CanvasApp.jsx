import { useState, useRef, useEffect } from 'react';
import { Stage, Layer, Rect, Transformer } from 'react-konva';
import { useAuth } from './Context/AuthContext';
import axios from 'axios';

function CanvasApp() {
  const { user, logout } = useAuth();
  const [rectangles, setRectangles] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [newRect, setNewRect] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const transformerRef = useRef();
  const stageRef = useRef();

  // ✅ Load annotations on mount
  useEffect(() => {
    if (user) loadAnnotations();
  }, [user])

  const loadAnnotations = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/annotations');
      setRectangles(data || []);
    } catch (err) {
      console.error('Load failed:', err);
    }
  };

  const saveAnnotation = async (updatedRectangles) => {
    try {
      await axios.put('http://localhost:5000/api/annotations', { rectangles: updatedRectangles });
    } catch (err) {
      console.error('Save failed:', err);
    }
  };

  const addRandomRect = () => {
    const newRectData = {
      id: `rect${Date.now()}`,
      x: 50 + Math.random() * 200,
      y: 50 + Math.random() * 200,
      width: 100,
      height: 80,
      fill: 'rgba(0,100,255,0.6)'
    };
    const updated = [...rectangles, newRectData];
    setRectangles(updated);
    saveAnnotation(updated);
  };

  const deleteRect = () => {
    if (selectedId) {
      const updated = rectangles.filter(r => r.id !== selectedId);
      setRectangles(updated);
      setSelectedId(null);
      saveAnnotation(updated);
    }
  };

  // Transformer effect
  useEffect(() => {
    if (selectedId && transformerRef.current && stageRef.current) {
      const stage = stageRef.current.getStage();
      const node = stage.findOne(`#${selectedId}`);
      if (node) {
        transformerRef.current.nodes([node]);
        transformerRef.current.getLayer()?.batchDraw();
      }
    }
  }, [selectedId]);

  const handleStageMouseDown = (e) => {
  if (isDrawing && e.target === e.target.getStage()) {
    const pos = e.target.getStage().getPointerPosition();
    setNewRect({ x: pos.x, y: pos.y, width: 0, height: 0 });
    setSelectedId(null);
    if (transformerRef.current) transformerRef.current.nodes([]);  // Add this
  } else if (!isDrawing && e.target === e.target.getStage()) {
    setSelectedId(null);
    if (transformerRef.current) transformerRef.current.nodes([]);
  }
};

const handleStageMouseMove = (e) => {
  if (isDrawing) {  // Remove `newRect.width === 0` condition
    const pos = e.target.getStage().getPointerPosition();
    setNewRect({
      x: Math.min(newRect.x, pos.x),
      y: Math.min(newRect.y, pos.y),
      width: Math.abs(pos.x - newRect.x),
      height: Math.abs(pos.y - newRect.y)
    });
  }
};

  const handleStageMouseUp = () => {
    if (isDrawing && newRect.width > 10) {
      const newRectData = {
        id: `rect${Date.now()}`,
        ...newRect,
        fill: 'rgba(0,100,255,0.6)'
      };
      const updated = [...rectangles, newRectData];
      setRectangles(updated);
      saveAnnotation(updated);
    }
    setNewRect({ x: 0, y: 0, width: 0, height: 0 });
  };

  const handleRectClick = (id) => setSelectedId(id);

  const selectedRect = rectangles.find(r => r.id === selectedId);

  return (
    <div>
      <div style={{ marginBottom: 10 }}>
        <button onClick={() => setIsDrawing(!isDrawing)}>
          {isDrawing ? 'Select' : '🖊️ Draw'} Mode
        </button>
        <button onClick={addRandomRect}>+ Random Rect</button>
        <button onClick={deleteRect} disabled={!selectedId}>🗑️ Delete</button>
        <button onClick={logout}>Logout</button>
      </div>
      
      {selectedId && selectedRect && (
        <div>X: {selectedRect.x.toFixed(0)} Y: {selectedRect.y.toFixed(0)} W: {selectedRect.width} H: {selectedRect.height}</div>
      )}
      
      <Stage 
        ref={stageRef}
        width={800} 
        height={600} 
        style={{ border: '1px solid black', marginTop: 10 }}
        onMouseDown={handleStageMouseDown}
        onMouseMove={handleStageMouseMove}
        onMouseUp={handleStageMouseUp}
      >
        <Layer>
          {rectangles.map((rect) => (
            <Rect
              key={rect.id}
              id={rect.id}
              x={rect.x}
              y={rect.y}
              width={rect.width}
              height={rect.height}
              fill={rect.fill}
              stroke={rect.id === selectedId ? 'red' : 'black'}
              strokeWidth={2}
              draggable={!isDrawing}
              onClick={() => handleRectClick(rect.id)}
              onDragStart={() => handleRectClick(rect.id)}
              onDragEnd={(e) => {
                const target = e.target;
                const updated = rectangles.map(r => 
                  r.id === target.attrs.id 
                    ? { 
                        ...r, 
                        x: target.x(), 
                        y: target.y(),
                        width: target.width(),
                        height: target.height()
                      }
                    : r
                );
                setRectangles(updated);
                saveAnnotation(updated);
              }}
            />
          ))}
          {isDrawing && newRect.width > 0 && (
            <Rect
              x={newRect.x}
              y={newRect.y}
              width={newRect.width}
              height={newRect.height}
              fill="rgba(0,255,0,0.3)"
              stroke="green"
              strokeWidth={2}
            />
          )}
          <Transformer ref={transformerRef} />
        </Layer>
      </Stage>
    </div>
  );
}

export default CanvasApp;
