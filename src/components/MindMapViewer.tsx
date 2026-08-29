import React, { useState } from 'react';
import { MindMapNode } from '@/types';
import { FiChevronRight, FiChevronDown } from 'react-icons/fi';

interface MindMapViewerProps {
  rootNode: MindMapNode;
  className?: string;
}

interface MindMapNodeProps {
  node: MindMapNode;
  level: number;
  onToggle: (nodeId: string) => void;
  expandedNodes: Set<string>;
}

const MindMapNodeComponent: React.FC<MindMapNodeProps> = ({ node, level, onToggle, expandedNodes }) => {
  const isExpanded = expandedNodes.has(node.id);
  const hasChildren = node.children && node.children.length > 0;

  const colors = [
    'bg-blue-100 border-blue-300',
    'bg-green-100 border-green-300',
    'bg-yellow-100 border-yellow-300',
    'bg-purple-100 border-purple-300',
    'bg-pink-100 border-pink-300',
  ];

  const colorClass = colors[level % colors.length];

  return (
    <div className="ml-4">
      <div className="flex items-center gap-2 my-1">
        {hasChildren && (
          <button
            onClick={() => onToggle(node.id)}
            className="text-gray-600 hover:text-gray-800 transition-colors"
          >
            {isExpanded ? <FiChevronDown size={18} /> : <FiChevronRight size={18} />}
          </button>
        )}
        {!hasChildren && <div className="w-5"></div>}
        
        <div className={`px-3 py-2 rounded-lg border-2 font-semibold text-gray-800 ${colorClass}`}>
          {node.label}
        </div>
      </div>

      {hasChildren && isExpanded && (
        <div className="ml-2 border-l-2 border-gray-300">
          {node.children.map((child) => (
            <MindMapNodeComponent
              key={child.id}
              node={child}
              level={level + 1}
              onToggle={onToggle}
              expandedNodes={expandedNodes}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const MindMapViewer: React.FC<MindMapViewerProps> = ({ rootNode, className = '' }) => {
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set([rootNode.id]));

  const handleToggle = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleExpandAll = () => {
    const allNodes = new Set<string>();
    const collectAllNodes = (node: MindMapNode) => {
      allNodes.add(node.id);
      if (node.children) {
        node.children.forEach(collectAllNodes);
      }
    };
    collectAllNodes(rootNode);
    setExpandedNodes(allNodes);
  };

  const handleCollapseAll = () => {
    setExpandedNodes(new Set([rootNode.id]));
  };

  return (
    <div className={`bg-white p-6 rounded-lg shadow-lg ${className}`}>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mind Map</h2>
        <div className="flex gap-2">
          <button
            onClick={handleExpandAll}
            className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors"
          >
            Expand All
          </button>
          <button
            onClick={handleCollapseAll}
            className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600 transition-colors"
          >
            Collapse All
          </button>
        </div>
      </div>

      <div className="overflow-auto max-h-96 bg-gray-50 p-4 rounded-lg border border-gray-200">
        <MindMapNodeComponent
          node={rootNode}
          level={0}
          onToggle={handleToggle}
          expandedNodes={expandedNodes}
        />
      </div>

      <div className="mt-4 text-sm text-gray-600">
        <p>💡 Click the arrows to expand/collapse nodes</p>
      </div>
    </div>
  );
};
