import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const UpdateStatusModal = ({ application, onSubmit, onClose }) => {
  const [selectedStatus, setSelectedStatus] = useState(application?.status);
  const [notes, setNotes] = useState('');

  const statusOptions = [
    'Applied',
    'Under Review',
    'Interview Scheduled',
    'Rejected',
    'Offer Received'
  ];

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(selectedStatus, notes);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-300 p-4">
      <div className="bg-card rounded-lg shadow-elevated w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Update Application Status</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-md transition-smooth"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <div className="flex items-center space-x-3 mb-4 p-3 bg-muted/50 rounded-lg">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Building2" size={20} className="text-primary" />
              </div>
              <div>
                <div className="font-medium text-text-primary">{application?.company}</div>
                <div className="text-sm text-text-secondary">{application?.position}</div>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              New Status
            </label>
            <div className="space-y-2">
              {statusOptions?.map((status) => (
                <label key={status} className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/30 cursor-pointer transition-smooth">
                  <input
                    type="radio"
                    name="status"
                    value={status}
                    checked={selectedStatus === status}
                    onChange={(e) => setSelectedStatus(e?.target?.value)}
                    className="w-4 h-4 text-primary border-border focus:ring-primary"
                  />
                  <span className="text-sm text-text-primary">{status}</span>
                </label>
              ))}
            </div>
          </div>

          <Input
            label="Notes (Optional)"
            type="text"
            placeholder="Add any additional notes..."
            value={notes}
            onChange={(e) => setNotes(e?.target?.value)}
            description="Any additional information about this status update"
          />

          <div className="flex space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              fullWidth
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="default"
              fullWidth
            >
              Update Status
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateStatusModal;