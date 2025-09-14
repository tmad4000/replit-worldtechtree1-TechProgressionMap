import { Handle, Position } from '@xyflow/react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface TechNodeData {
  id: string;
  title: string;
  description: string;
  category: string;
  status: 'historical' | 'current' | 'future';
  year?: number | null;
  dependencies: string[];
  icon?: string | null;
}

interface TechNodeProps {
  data: TechNodeData;
  selected?: boolean;
}

export default function TechNode({ data, selected }: TechNodeProps) {
  const getStatusColor = (status: TechNodeData['status']) => {
    switch (status) {
      case 'historical': return 'bg-green-600/20 border-green-500 text-green-300';
      case 'current': return 'bg-orange-600/20 border-orange-500 text-orange-300';
      case 'future': return 'bg-purple-600/20 border-purple-500 text-purple-300';
    }
  };

  const getStatusBadge = (status: TechNodeData['status']) => {
    switch (status) {
      case 'historical': return 'Complete';
      case 'current': return 'In Progress';
      case 'future': return 'Planned';
    }
  };

  return (
    <div
      className={cn(
        "relative bg-card border-2 rounded-lg p-4 min-w-48 max-w-64 cursor-pointer transition-all duration-200 hover-elevate",
        getStatusColor(data.status),
        selected && "ring-2 ring-primary"
      )}
      data-testid={`tech-node-${data.id}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-primary border-2 border-background"
      />
      
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-sm leading-tight">{data.title}</h3>
          {data.year && (
            <span className="text-xs text-muted-foreground ml-2">{data.year}</span>
          )}
        </div>
        
        <p className="text-xs text-muted-foreground line-clamp-2">
          {data.description}
        </p>
        
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs">
            {data.category}
          </Badge>
          <Badge 
            variant="secondary" 
            className={cn("text-xs", getStatusColor(data.status))}
          >
            {getStatusBadge(data.status)}
          </Badge>
        </div>
      </div>

      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-primary border-2 border-background"
      />
    </div>
  );
}