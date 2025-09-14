import { useCallback, useState, useEffect } from 'react';
import {
  ReactFlow,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  ConnectionMode,
  Background,
  BackgroundVariant,
  MiniMap,
  Controls,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useQuery } from '@tanstack/react-query';
import TechNode, { type TechNodeData } from './TechNode';
import type { TechnologyWithDependencies } from '@shared/schema';

const nodeTypes = {
  techNode: TechNode,
};

interface TechTreeCanvasProps {
  selectedCategories: string[];
  selectedEra: string;
  searchQuery: string;
  currentYear: number;
  onNodeClick: (nodeData: TechNodeData) => void;
}

export default function TechTreeCanvas({
  selectedCategories,
  selectedEra,
  searchQuery,
  currentYear,
  onNodeClick
}: TechTreeCanvasProps) {
  // Fetch technologies from API
  const { data: technologies = [], isLoading } = useQuery({
    queryKey: ['/api/technologies'],
  });

  // Convert database technologies to TechNodeData format
  const convertToTechNodeData = (tech: TechnologyWithDependencies): TechNodeData => ({
    id: tech.id,
    title: tech.title,
    description: tech.description,
    category: tech.category,
    status: tech.status as 'historical' | 'current' | 'future',
    year: tech.year,
    dependencies: tech.dependencies,
    icon: tech.icon
  });

  // Generate nodes from real data
  const generateNodes = (): Node<TechNodeData>[] => {
    if (!technologies.length) {
      // Fallback to mock data if no technologies exist yet
      return generateMockNodes();
    }

    return technologies.map((tech: TechnologyWithDependencies, index: number) => ({
      id: tech.id,
      type: 'techNode',
      position: { 
        x: (index % 4) * 300 + 100, 
        y: Math.floor(index / 4) * 200 + 100 
      },
      data: convertToTechNodeData(tech),
    }));
  };

  // Fallback mock data for initial setup
  const generateMockNodes = (): Node<TechNodeData>[] => {
    const technologies = [
      {
        id: '1',
        title: 'Fire',
        description: 'Control and use of fire for cooking, warmth, and protection',
        category: 'materials',
        status: 'historical' as const,
        year: -400000,
        dependencies: [],
        icon: '🔥'
      },
      {
        id: '2', 
        title: 'Agriculture',
        description: 'Systematic cultivation of plants and domestication of animals',
        category: 'biotech',
        status: 'historical' as const,
        year: -8000,
        dependencies: ['Fire'],
        icon: '🌾'
      },
      {
        id: '3',
        title: 'Writing',
        description: 'System of symbols to represent language and record information',
        category: 'communication',
        status: 'historical' as const,
        year: -3200,
        dependencies: ['Agriculture'],
        icon: '📝'
      },
      {
        id: '4',
        title: 'Printing Press',
        description: 'Mechanical device for reproducing written text through movable type',
        category: 'communication',
        status: 'historical' as const,
        year: 1440,
        dependencies: ['Writing'],
        icon: '📰'
      },
      {
        id: '5',
        title: 'Steam Engine',
        description: 'Heat engine that converts steam thermal energy into mechanical energy',
        category: 'energy',
        status: 'historical' as const,
        year: 1712,
        dependencies: ['Fire'],
        icon: '🚂'
      },
      {
        id: '6',
        title: 'Computer',
        description: 'Electronic device for processing and storing information',
        category: 'computing',
        status: 'historical' as const,
        year: 1946,
        dependencies: ['Steam Engine'],
        icon: '💻'
      },
      {
        id: '7',
        title: 'Internet',
        description: 'Global network connecting millions of computers worldwide',
        category: 'communication',
        status: 'historical' as const,
        year: 1969,
        dependencies: ['Computer'],
        icon: '🌐'
      },
      {
        id: '8',
        title: 'Lab Grown Meat',
        description: 'Cellular agriculture technique to produce meat from animal cells',
        category: 'biotech',
        status: 'current' as const,
        year: 2023,
        dependencies: ['Computer'],
        icon: '🧬'
      },
      {
        id: '9',
        title: 'Lab Grown Organs',
        description: 'Bioengineered functional human organs from stem cells',
        category: 'medicine',
        status: 'future' as const,
        year: 2035,
        dependencies: ['Lab Grown Meat'],
        icon: '🫀'
      },
      {
        id: '10',
        title: 'Lab Grown Limbs',
        description: 'Complete limb transplantation using bioengineered tissue',
        category: 'medicine',
        status: 'future' as const,
        year: 2045,
        dependencies: ['Lab Grown Organs'],
        icon: '🦾'
      },
      {
        id: '11',
        title: 'Quantum Computing',
        description: 'Computing using quantum-mechanical phenomena like superposition',
        category: 'computing',
        status: 'current' as const,
        year: 2025,
        dependencies: ['Computer'],
        icon: '⚛️'
      },
      {
        id: '12',
        title: 'Mars Colony',
        description: 'Self-sustaining human settlement on Mars',
        category: 'space',
        status: 'future' as const,
        year: 2050,
        dependencies: ['Quantum Computing'],
        icon: '🚀'
      }
    ];

    return technologies.map((tech, index) => ({
      id: tech.id,
      type: 'techNode',
      position: { 
        x: (index % 4) * 300 + 100, 
        y: Math.floor(index / 4) * 200 + 100 
      },
      data: tech,
    }));
  };

  const generateEdges = (): Edge[] => {
    const allNodes = generateNodes();
    const edges: Edge[] = [];

    allNodes.forEach(node => {
      const techData = node.data as TechNodeData;
      techData.dependencies.forEach(depId => {
        const sourceNode = allNodes.find(n => n.data.title === depId || n.data.id === depId);
        if (sourceNode) {
          edges.push({
            id: `e${sourceNode.id}-${node.id}`,
            source: sourceNode.id,
            target: node.id,
            type: 'smoothstep',
            animated: true,
            style: { stroke: 'hsl(200 30% 40%)', strokeWidth: 2 }
          });
        }
      });
    });

    return edges;
  };

  const [nodes, setNodes, onNodesChange] = useNodesState(generateNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(generateEdges());

  // Update nodes when data changes
  useEffect(() => {
    const newNodes = generateNodes();
    const newEdges = generateEdges();
    setNodes(newNodes);
    setEdges(newEdges);
  }, [technologies]);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const onNodeDoubleClick = useCallback((_: React.MouseEvent, node: Node) => {
    if (node.data) {
      onNodeClick(node.data as TechNodeData);
    }
  }, [onNodeClick]);

  // Filter nodes based on current filters
  const filteredNodes = nodes.filter(node => {
    const data = node.data as TechNodeData;
    
    // Category filter
    if (selectedCategories.length > 0 && !selectedCategories.includes(data.category)) {
      return false;
    }
    
    // Era filter
    if (selectedEra !== 'all') {
      const year = data.year || 0;
      switch (selectedEra) {
        case 'ancient': return year < 1000;
        case 'medieval': return year >= 1000 && year < 1500;
        case 'industrial': return year >= 1500 && year < 1900;
        case 'modern': return year >= 1900 && year < 2000;
        case 'digital': return year >= 2000 && year < 2020;
        case 'current': return year >= 2020 && year < 2030;
        case 'future': return year >= 2030;
        default: return true;
      }
    }
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return data.title.toLowerCase().includes(query) || 
             data.description.toLowerCase().includes(query);
    }
    
    // Timeline filter
    if (data.year && data.year > currentYear) {
      return false;
    }
    
    return true;
  });

  // Filter edges to only show connections between visible nodes
  const filteredEdges = edges.filter(edge => {
    const sourceVisible = filteredNodes.some(node => node.id === edge.source);
    const targetVisible = filteredNodes.some(node => node.id === edge.target);
    return sourceVisible && targetVisible;
  });

  if (isLoading) {
    return (
      <div className="h-full w-full bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading technology tree...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-background" data-testid="tech-tree-canvas">
      <ReactFlow
        nodes={filteredNodes}
        edges={filteredEdges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeDoubleClick={onNodeDoubleClick}
        connectionMode={ConnectionMode.Loose}
        nodeTypes={nodeTypes}
        fitView
        className="tech-tree-flow"
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={20} 
          size={1}
          className="bg-background"
        />
        <MiniMap 
          className="bg-card border border-border"
          nodeColor="#60a5fa"
          maskColor="rgba(0, 0, 0, 0.2)"
        />
        <Controls className="bg-card border border-border" />
      </ReactFlow>
    </div>
  );
}