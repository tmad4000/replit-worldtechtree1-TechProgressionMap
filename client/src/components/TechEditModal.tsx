import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { Plus, X, Save, Trash2 } from 'lucide-react';
import type { TechnologyWithDependencies, InsertTechnology } from '@shared/schema';
import type { TechNodeData } from './TechNode';

interface TechEditModalProps {
  isOpen: boolean;
  onClose: () => void;
  techData?: TechnologyWithDependencies | null;
  availableTechs?: TechnologyWithDependencies[];
  mode: 'create' | 'edit';
}

const categories = [
  { value: 'medicine', label: 'Medicine' },
  { value: 'computing', label: 'Computing' },
  { value: 'energy', label: 'Energy' },
  { value: 'materials', label: 'Materials' },
  { value: 'space', label: 'Space' },
  { value: 'communication', label: 'Communication' },
  { value: 'biotech', label: 'Biotechnology' }
];

const statusOptions = [
  { value: 'historical', label: 'Historical (Completed)' },
  { value: 'current', label: 'Current (In Progress)' },
  { value: 'future', label: 'Future (Planned)' }
];

export default function TechEditModal({ 
  isOpen, 
  onClose, 
  techData, 
  availableTechs = [], 
  mode 
}: TechEditModalProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<InsertTechnology>({
    title: '',
    description: '',
    category: 'computing',
    status: 'current',
    year: new Date().getFullYear(),
    icon: ''
  });
  const [selectedDependencies, setSelectedDependencies] = useState<string[]>([]);

  // Initialize form data when modal opens or techData changes
  useEffect(() => {
    if (isOpen) {
      if (mode === 'edit' && techData) {
        setFormData({
          title: techData.title,
          description: techData.description,
          category: techData.category,
          status: techData.status as 'historical' | 'current' | 'future',
          year: techData.year,
          icon: techData.icon || ''
        });
        setSelectedDependencies(techData.dependencies || []);
      } else {
        // Reset for create mode
        setFormData({
          title: '',
          description: '',
          category: 'computing',
          status: 'current',
          year: new Date().getFullYear(),
          icon: ''
        });
        setSelectedDependencies([]);
      }
    }
  }, [isOpen, mode, techData]);

  // Create mutation
  const createMutation = useMutation({
    mutationFn: async (data: InsertTechnology) => {
      return apiRequest('/api/technologies', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    },
    onSuccess: async (newTech) => {
      // Add dependencies if any selected
      if (selectedDependencies.length > 0) {
        for (const depId of selectedDependencies) {
          await apiRequest(`/api/technologies/${newTech.id}/dependencies`, {
            method: 'POST',
            body: JSON.stringify({ dependsOnId: depId }),
          });
        }
      }
      queryClient.invalidateQueries({ queryKey: ['/api/technologies'] });
      toast({
        title: 'Success',
        description: 'Technology created successfully',
      });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to create technology',
        variant: 'destructive',
      });
    },
  });

  // Update mutation
  const updateMutation = useMutation({
    mutationFn: async (data: InsertTechnology) => {
      return apiRequest(`/api/technologies/${techData!.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/technologies'] });
      toast({
        title: 'Success',
        description: 'Technology updated successfully',
      });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to update technology',
        variant: 'destructive',
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      return apiRequest(`/api/technologies/${techData!.id}`, {
        method: 'DELETE',
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/technologies'] });
      toast({
        title: 'Success',
        description: 'Technology deleted successfully',
      });
      onClose();
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to delete technology',
        variant: 'destructive',
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'create') {
      createMutation.mutate(formData);
    } else {
      updateMutation.mutate(formData);
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this technology? This action cannot be undone.')) {
      deleteMutation.mutate();
    }
  };

  const addDependency = (techId: string) => {
    if (!selectedDependencies.includes(techId)) {
      setSelectedDependencies([...selectedDependencies, techId]);
    }
  };

  const removeDependency = (techId: string) => {
    setSelectedDependencies(selectedDependencies.filter(id => id !== techId));
  };

  const availableDependencies = availableTechs.filter(tech => 
    tech.id !== techData?.id && !selectedDependencies.includes(tech.id)
  );

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-tech-edit">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? 'Add New Technology' : 'Edit Technology'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Lab Grown Meat"
                required
                data-testid="input-title"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="icon">Icon (Emoji)</Label>
              <Input
                id="icon"
                value={formData.icon || ''}
                onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                placeholder="🧬"
                data-testid="input-icon"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Detailed description of the technology..."
              required
              rows={3}
              data-testid="textarea-description"
            />
          </div>

          {/* Category and Status */}
          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select
                value={formData.category}
                onValueChange={(value) => setFormData({ ...formData, category: value })}
              >
                <SelectTrigger data-testid="select-category">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Status *</Label>
              <Select
                value={formData.status}
                onValueChange={(value) => setFormData({ ...formData, status: value as 'historical' | 'current' | 'future' })}
              >
                <SelectTrigger data-testid="select-status">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {statusOptions.map((status) => (
                    <SelectItem key={status.value} value={status.value}>
                      {status.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input
                id="year"
                type="number"
                value={formData.year || ''}
                onChange={(e) => setFormData({ ...formData, year: e.target.value ? parseInt(e.target.value) : null })}
                placeholder="2024"
                data-testid="input-year"
              />
            </div>
          </div>

          {/* Dependencies */}
          <div className="space-y-4">
            <Label>Dependencies</Label>
            <p className="text-sm text-muted-foreground">
              Select technologies that this technology depends on (prerequisites).
            </p>
            
            {/* Selected Dependencies */}
            {selectedDependencies.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm">Selected Dependencies:</Label>
                <div className="flex flex-wrap gap-2">
                  {selectedDependencies.map((depId) => {
                    const dep = availableTechs.find(t => t.id === depId);
                    return dep ? (
                      <Badge key={depId} variant="secondary" className="flex items-center gap-1">
                        {dep.icon} {dep.title}
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                          onClick={() => removeDependency(depId)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {/* Add Dependencies */}
            {availableDependencies.length > 0 && (
              <div className="space-y-2">
                <Label className="text-sm">Add Dependency:</Label>
                <Select onValueChange={addDependency}>
                  <SelectTrigger data-testid="select-add-dependency">
                    <SelectValue placeholder="Select a technology..." />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDependencies.map((tech) => (
                      <SelectItem key={tech.id} value={tech.id}>
                        <div className="flex items-center gap-2">
                          <span>{tech.icon}</span>
                          <span>{tech.title}</span>
                          <Badge variant="outline" className="text-xs">
                            {tech.category}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          <DialogFooter className="flex justify-between">
            <div>
              {mode === 'edit' && (
                <Button
                  type="button"
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={deleteMutation.isPending}
                  data-testid="button-delete"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              )}
            </div>
            
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={createMutation.isPending || updateMutation.isPending}
                data-testid="button-save"
              >
                <Save className="h-4 w-4 mr-2" />
                {mode === 'create' ? 'Create' : 'Save Changes'}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}