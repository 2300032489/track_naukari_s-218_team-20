import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import StatusBadge from './StatusBadge';
import UpdateStatusModal from './UpdateStatusModal';
import FollowUpModal from './FollowUpModal';

const ApplicationTable = ({ applications, onUpdateStatus, onScheduleFollowUp }) => {
  const [selectedApp, setSelectedApp] = useState(null);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showFollowUpModal, setShowFollowUpModal] = useState(false);

  const handleStatusUpdate = (appId) => {
    const app = applications?.find(a => a?.id === appId);
    setSelectedApp(app);
    setShowStatusModal(true);
  };

  const handleFollowUp = (appId) => {
    const app = applications?.find(a => a?.id === appId);
    setSelectedApp(app);
    setShowFollowUpModal(true);
  };

  const handleStatusSubmit = (newStatus, notes) => {
    onUpdateStatus(selectedApp?.id, newStatus, notes);
    setShowStatusModal(false);
    setSelectedApp(null);
  };

  const handleFollowUpSubmit = (date, message) => {
    onScheduleFollowUp(selectedApp?.id, date, message);
    setShowFollowUpModal(false);
    setSelectedApp(null);
  };

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const isOverdue = (followUpDate) => {
    if (!followUpDate) return false;
    return new Date(followUpDate) < new Date();
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="text-left p-4 font-semibold text-text-primary">Company</th>
              <th className="text-left p-4 font-semibold text-text-primary">Position</th>
              <th className="text-left p-4 font-semibold text-text-primary">Applied Date</th>
              <th className="text-left p-4 font-semibold text-text-primary">Status</th>
              <th className="text-left p-4 font-semibold text-text-primary">Next Follow-up</th>
              <th className="text-left p-4 font-semibold text-text-primary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications?.map((app) => (
              <tr key={app?.id} className="border-b border-border hover:bg-muted/30 transition-smooth">
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="Building2" size={20} className="text-primary" />
                    </div>
                    <div>
                      <div className="font-medium text-text-primary">{app?.company}</div>
                      <div className="text-sm text-text-secondary">{app?.location}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="font-medium text-text-primary">{app?.position}</div>
                  <div className="text-sm text-text-secondary">{app?.department}</div>
                </td>
                <td className="p-4 text-text-secondary">
                  {formatDate(app?.appliedDate)}
                </td>
                <td className="p-4">
                  <StatusBadge status={app?.status} />
                </td>
                <td className="p-4">
                  {app?.nextFollowUp ? (
                    <div className={`text-sm ${isOverdue(app?.nextFollowUp) ? 'text-destructive font-medium' : 'text-text-secondary'}`}>
                      {formatDate(app?.nextFollowUp)}
                      {isOverdue(app?.nextFollowUp) && (
                        <div className="flex items-center mt-1">
                          <Icon name="AlertCircle" size={12} className="text-destructive mr-1" />
                          <span className="text-xs">Overdue</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span className="text-text-secondary text-sm">Not set</span>
                  )}
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Edit3"
                      onClick={() => handleStatusUpdate(app?.id)}
                    >
                      Update
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Calendar"
                      onClick={() => handleFollowUp(app?.id)}
                    >
                      Follow-up
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Cards */}
      <div className="lg:hidden space-y-4">
        {applications?.map((app) => (
          <div key={app?.id} className="bg-card border border-border rounded-lg p-4 shadow-subtle">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Building2" size={20} className="text-primary" />
                </div>
                <div>
                  <div className="font-medium text-text-primary">{app?.company}</div>
                  <div className="text-sm text-text-secondary">{app?.location}</div>
                </div>
              </div>
              <StatusBadge status={app?.status} />
            </div>
            
            <div className="space-y-2 mb-4">
              <div>
                <span className="text-sm font-medium text-text-primary">{app?.position}</span>
                <span className="text-sm text-text-secondary ml-2">• {app?.department}</span>
              </div>
              <div className="text-sm text-text-secondary">
                Applied: {formatDate(app?.appliedDate)}
              </div>
              {app?.nextFollowUp && (
                <div className={`text-sm ${isOverdue(app?.nextFollowUp) ? 'text-destructive font-medium' : 'text-text-secondary'}`}>
                  Next Follow-up: {formatDate(app?.nextFollowUp)}
                  {isOverdue(app?.nextFollowUp) && (
                    <span className="ml-2 text-xs">(Overdue)</span>
                  )}
                </div>
              )}
            </div>
            
            <div className="flex space-x-2">
              <Button
                variant="outline"
                size="sm"
                iconName="Edit3"
                onClick={() => handleStatusUpdate(app?.id)}
                fullWidth
              >
                Update Status
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Calendar"
                onClick={() => handleFollowUp(app?.id)}
                fullWidth
              >
                Follow-up
              </Button>
            </div>
          </div>
        ))}
      </div>
      {/* Modals */}
      {showStatusModal && selectedApp && (
        <UpdateStatusModal
          application={selectedApp}
          onSubmit={handleStatusSubmit}
          onClose={() => {
            setShowStatusModal(false);
            setSelectedApp(null);
          }}
        />
      )}
      {showFollowUpModal && selectedApp && (
        <FollowUpModal
          application={selectedApp}
          onSubmit={handleFollowUpSubmit}
          onClose={() => {
            setShowFollowUpModal(false);
            setSelectedApp(null);
          }}
        />
      )}
    </>
  );
};

export default ApplicationTable;