import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FollowUpModal = ({ application, onSubmit, onClose }) => {
  const [followUpDate, setFollowUpDate] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (!followUpDate) return;
    onSubmit(followUpDate, message);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    return tomorrow?.toISOString()?.split('T')?.[0];
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-300 p-4">
      <div className="bg-card rounded-lg shadow-elevated w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h3 className="text-lg font-semibold text-text-primary">Schedule Follow-up</h3>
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

          <Input
            label="Follow-up Date"
            type="date"
            value={followUpDate}
            onChange={(e) => setFollowUpDate(e?.target?.value)}
            min={getTomorrowDate()}
            required
            description="Select when you want to follow up on this application"
          />

          <Input
            label="Reminder Message (Optional)"
            type="text"
            placeholder="e.g., Follow up on application status, Send thank you email..."
            value={message}
            onChange={(e) => setMessage(e?.target?.value)}
            description="Custom message to remind you what action to take"
          />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={16} className="text-blue-600 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium">Follow-up Tips:</p>
                <ul className="mt-1 space-y-1 text-xs">
                  <li>• Wait 1-2 weeks after applying before following up</li>
                  <li>• Send a polite email expressing continued interest</li>
                  <li>• Reference specific aspects of the role or company</li>
                </ul>
              </div>
            </div>
          </div>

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
              iconName="Calendar"
              fullWidth
            >
              Schedule Follow-up
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FollowUpModal;