import { useState } from 'react';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';

interface UpdateAssigneesDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  ticketId: string;
}

interface Assignee {
  id: string;
  name: string;
}

export function UpdateAssigneesDialog({ open, onOpenChange, ticketId }: UpdateAssigneesDialogProps) {
  const [assignees, setAssignees] = useState<Assignee[]>([
    { id: '1', name: 'jdeguzman_lycostable3' },
    { id: '2', name: 'kengelbertona_crrubin' },
    { id: '3', name: 'rstandardberry@editorial.com' },
  ]);

  const [newAssignee, setNewAssignee] = useState('');

  const handleRemoveAssignee = (id: string) => {
    setAssignees(assignees.filter(a => a.id !== id));
  };

  const handleAddAssignee = () => {
    if (newAssignee.trim()) {
      setAssignees([...assignees, { id: Date.now().toString(), name: newAssignee.trim() }]);
      setNewAssignee('');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>Update Ticket Assignees</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Assignee List */}
          <div className="space-y-2">
            {assignees.map((assignee) => (
              <div 
                key={assignee.id} 
                className="flex items-center justify-between p-3 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                <span className="text-sm">{assignee.name}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleRemoveAssignee(assignee.id)}
                  className="h-6 w-6 p-0 hover:bg-red-100 text-red-600 hover:text-red-700"
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>

          {/* Add New Assignee */}
          <div className="flex gap-2 pt-4 border-t border-gray-200">
            <Input
              placeholder="Enter username or email"
              value={newAssignee}
              onChange={(e) => setNewAssignee(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleAddAssignee();
                }
              }}
            />
            <Button 
              onClick={handleAddAssignee}
              className="bg-[#8B1A1A] hover:bg-[#6B1414]"
            >
              Add
            </Button>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-2 pt-4 border-t border-gray-200">
            <Button 
              variant="outline" 
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button 
              className="bg-[#8B1A1A] hover:bg-[#6B1414]"
              onClick={() => onOpenChange(false)}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
