import React, { useState } from "react";
import { X } from "lucide-react";
import { MaintenanceItem } from "../types/inventory-alerts-maintenance";

export interface ScheduleServiceFormData {
  assignedTechnician: string;
  serviceDate: string;
  serviceType: string;
  priority: string;
  notes: string;
}

interface ScheduleServiceDialogProps {
  isOpen: boolean;
  item: MaintenanceItem | null;
  onClose: () => void;
  onSubmit: (id: string, data: ScheduleServiceFormData) => void;
}

export function ScheduleServiceDialog({ isOpen, item, onClose, onSubmit }: ScheduleServiceDialogProps) {
  const [assignedTechnician, setAssignedTechnician] = useState("");
  const [serviceDate, setServiceDate] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [priority, setPriority] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");

  if (!isOpen || !item) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!assignedTechnician) {
      setError("Assigned technician is required");
      return;
    }
    if (!serviceDate) {
      setError("Service date is required");
      return;
    }
    if (!serviceType) {
      setError("Service type is required");
      return;
    }
    if (!priority) {
      setError("Priority is required");
      return;
    }

    onSubmit(item.id, {
      assignedTechnician,
      serviceDate,
      serviceType,
      priority,
      notes
    });

    // Reset form
    setAssignedTechnician("");
    setServiceDate("");
    setServiceType("");
    setPriority("");
    setNotes("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900">Schedule Service</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-500 transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 text-sm text-rose-600 bg-rose-50 rounded-lg border border-rose-100">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Name</label>
            <input 
              type="text" 
              value={item.equipmentName}
              readOnly
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-500 text-sm cursor-not-allowed outline-none"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Assigned Technician</label>
            <input 
              type="text" 
              value={assignedTechnician}
              onChange={(e) => setAssignedTechnician(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              placeholder="e.g. John Doe"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Service Date</label>
              <input 
                type="date" 
                value={serviceDate}
                onChange={(e) => setServiceDate(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select 
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm bg-white"
              >
                <option value="">Select...</option>
                <option value="Normal">Normal</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Service Type</label>
            <select 
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm bg-white"
            >
              <option value="">Select...</option>
              <option value="Calibration">Calibration</option>
              <option value="Repair">Repair</option>
              <option value="Filter Replacement">Filter Replacement</option>
              <option value="Inspection">Inspection</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
            <textarea 
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-600 focus:border-transparent outline-none transition-all text-sm resize-none"
              rows={3}
            />
          </div>
          
          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors shadow-sm"
            >
              Confirm Schedule
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
