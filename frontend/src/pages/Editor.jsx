import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Canvas2D from '../components/canvas/Canvas2D';
import Canvas3D from '../components/canvas/Canvas3D';
import ViewToggle from '../components/canvas/ViewToggle';
import ElementLibrary from '../components/sidebar/ElementLibrary';
import PropertiesPanel from '../components/sidebar/PropertiesPanel';
import Toolbar from '../components/toolbar/Toolbar';
import AIChat from '../components/ai/AIChat';
import { useProjectStore } from '../store/projectStore';
import { Maximize2, Minimize2, Bot, X } from 'lucide-react';

const Editor = () => {
  const [viewMode, setViewMode] = useState('2d'); // '2d' o '3d'
  const [selectedObject, setSelectedObject] = useState(null);
  const [showAIChat, setShowAIChat] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const { currentProject, updateProject } = useProjectStore();

  return (
    <div className="h-screen flex flex-col">
      {/* Barra superior moderna */}
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 px-6 py-3 flex items-center justify-between shadow-sm"
      >
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
            ArtSpace Planner Pro
          </h1>
          <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
            Beta 2.0
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAIChat(!showAIChat)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
              showAIChat 
                ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/30' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Bot size={18} />
            <span className="text-sm font-medium">Asistente IA</span>
          </motion.button>
        </div>
      </motion.header>

      {/* Toolbar */}
      <Toolbar />

      {/* Área principal */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Sidebar izquierdo - Biblioteca */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-80 bg-white/80 backdrop-blur-md border-r border-gray-200/50 flex flex-col shadow-lg"
        >
          <ElementLibrary />
        </motion.div>

        {/* Área central - Canvas */}
        <motion.div 
          layout
          className={`flex-1 relative ${isFullscreen ? 'fixed inset-0 z-50' : ''}`}
        >
          <div className="absolute inset-0 p-4">
            <div className="relative w-full h-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200/50">
              {viewMode === '2d' ? (
                <Canvas2D onObjectSelect={setSelectedObject} />
              ) : (
                <Canvas3D onObjectSelect={setSelectedObject} />
              )}
              
              {/* Botón fullscreen */}
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="absolute bottom-4 right-4 p-2 bg-white/90 backdrop-blur rounded-lg shadow-lg hover:bg-white transition-all z-10"
              >
                {isFullscreen ? <Minimize2 size={18} /> : <Maximize2 size={18} />}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Sidebar derecho - Propiedades */}
        <AnimatePresence>
          {selectedObject && (
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 20, opacity: 0 }}
              className="w-80 bg-white/80 backdrop-blur-md border-l border-gray-200/50 shadow-lg"
            >
              <PropertiesPanel 
                selectedObject={selectedObject} 
                onClose={() => setSelectedObject(null)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chat de IA flotante */}
        <AnimatePresence>
          {showAIChat && (
            <motion.div
              initial={{ x: 400, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 400, opacity: 0 }}
              className="absolute right-4 top-20 w-96 h-[calc(100vh-120px)] bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 overflow-hidden z-40"
            >
              <div className="flex items-center justify-between p-4 border-b border-gray-200/50">
                <div className="flex items-center space-x-2">
                  <Bot className="text-primary-600" size={20} />
                  <h3 className="font-semibold text-gray-800">Asistente de Análisis</h3>
                </div>
                <button
                  onClick={() => setShowAIChat(false)}
                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={18} className="text-gray-500" />
                </button>
              </div>
              <AIChat />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Editor;