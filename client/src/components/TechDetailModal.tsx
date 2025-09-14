import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Calendar, Users, ExternalLink, ArrowRight } from 'lucide-react';
import type { TechNodeData } from './TechNode';

interface TechDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  techData: TechNodeData | null;
}

export default function TechDetailModal({ isOpen, onClose, techData }: TechDetailModalProps) {
  if (!techData) return null;

  const getStatusColor = (status: TechNodeData['status']) => {
    switch (status) {
      case 'historical': return 'bg-green-600/20 border-green-500 text-green-300';
      case 'current': return 'bg-orange-600/20 border-orange-500 text-orange-300';
      case 'future': return 'bg-purple-600/20 border-purple-500 text-purple-300';
    }
  };

  // todo: remove mock functionality - replace with real data
  const mockResearchers = ['Dr. Sarah Chen', 'Prof. Mark Williams', 'Dr. Elena Rodriguez'];
  const mockFunding = '$2.3M from NIH, $1.8M from NSF';
  const mockNextSteps = ['Scale production', 'Reduce costs', 'Regulatory approval'];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="modal-tech-detail">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-2xl">{techData.icon}</span>
            <div>
              <h2 className="text-xl font-bold">{techData.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="outline">{techData.category}</Badge>
                <Badge className={getStatusColor(techData.status)}>
                  {techData.status === 'historical' ? 'Complete' : 
                   techData.status === 'current' ? 'In Progress' : 'Planned'}
                </Badge>
                {techData.year && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {techData.year}
                  </Badge>
                )}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground leading-relaxed">
              {techData.description}
            </p>
          </div>

          <Separator />

          {/* Dependencies */}
          {techData.dependencies.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3">Prerequisites</h3>
              <div className="space-y-2">
                {techData.dependencies.map((dep, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">{dep}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Research Team */}
          <div>
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Key Researchers
            </h3>
            <div className="flex flex-wrap gap-2">
              {mockResearchers.map((researcher, index) => (
                <Badge key={index} variant="secondary">
                  {researcher}
                </Badge>
              ))}
            </div>
          </div>

          {/* Funding */}
          <div>
            <h3 className="font-semibold mb-2">Funding</h3>
            <p className="text-sm text-muted-foreground">{mockFunding}</p>
          </div>

          {/* Next Steps */}
          {techData.status !== 'historical' && (
            <div>
              <h3 className="font-semibold mb-3">Next Steps</h3>
              <div className="space-y-2">
                {mockNextSteps.map((step, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-4">
            <Button variant="outline" className="flex items-center gap-2" data-testid="button-learn-more">
              <ExternalLink className="h-4 w-4" />
              Learn More
            </Button>
            <Button variant="outline" data-testid="button-view-related">
              View Related Technologies
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}