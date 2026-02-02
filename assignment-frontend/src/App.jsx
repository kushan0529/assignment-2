// import { useState, useRef, useEffect } from 'react';
// import { Stage, Layer, Rect, Transformer } from 'react-konva';

// function App() {
//   const [rectangles, setRectangles] = useState([]);
//   const [selectedId, setSelectedId] = useState(null);
//   const transformerRef = useRef();
//   const stageRef = useRef();

//   const addRectangle = () => {
//     const newRect = {
//       id: `rect${rectangles.length}`,
//       x: 50 + Math.random() * 200,
//       y: 50 + Math.random() * 200,
//       width: 100,
//       height: 80,
//       fill: 'rgba(0,100,255,0.6)'
//     };
//     setRectangles([...rectangles, newRect]);
//   };

//   const deleteRect = () => {
//     setRectangles(rectangles.filter(r => r.id !== selectedId));
//     setSelectedId(null);
//   };

//   // ✅ FIXED: Safe transformer connection
//   useEffect(() => {
//     if (selectedId && transformerRef.current) {
//       const stage = stageRef.current?.getStage();
//       if (stage) {
//         const node = stage.findOne(`#${selectedId}`);
//         if (node) {
//           transformerRef.current.nodes([node]);
//           transformerRef.current.getLayer()?.batchDraw();
//         }
//       }
//     }
//   }, [selectedId]);

//   const handleStageMouseDown = (e) => {
//     // ✅ FIXED: Safe deselection
//     if (e.target === e.target.getStage()) {
//       setSelectedId(null);
//       if (transformerRef.current) {
//         transformerRef.current.nodes([]);
//       }
//     }
//   };

//   const handleRectClick = (id) => {
//     setSelectedId(id);
//   };

//   return (
//     <div>
//       <h1>Annotation Tool</h1>
//       <button onClick={addRectangle}>+ Add Rectangle </button>
//       <button onClick={deleteRect}>🗑️ Delete</button>
      
//       <Stage 
//         ref={stageRef}
//         width={800} 
//         height={600} 
//         style={{ border: '1px solid black', marginTop: 10 }}
//         onMouseDown={handleStageMouseDown}
//       >
//         <Layer>
//           {rectangles.map((rect) => (
//             <Rect
//               key={rect.id}
//               id={rect.id}
//               x={rect.x}
//               y={rect.y}
//               width={rect.width}
//               height={rect.height}
//               fill={rect.fill}
//               stroke={rect.id === selectedId ? 'red' : 'black'}
//               strokeWidth={2}
//               draggable
//               onClick={() => handleRectClick(rect.id)}
//               onDragStart={() => handleRectClick(rect.id)}
//               onDragEnd={(e) => {
//                 const target = e.target;
//                 setRectangles(rectangles.map(r => 
//                   r.id === rect.id 
//                     ? { ...r, x: target.x(), y: target.y() }
//                     : r
//                 ));
//               }}
//             />
//           ))}
//           <Transformer ref={transformerRef} />
//         </Layer>
//       </Stage>
//     </div>
//   );
// }

// export default App;

// Add to your CanvasApp imports + topimport { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './Context/AuthContext';
import Login from './Login';
import CanvasApp from './CanvasApp';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/canvas" element={<ProtectedRoute><CanvasApp /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/login" />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
