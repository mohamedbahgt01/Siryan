"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { ActionItemData } from "../types/inventory-dashboard";
import { ActionItem } from "./ActionItem";
import { EmptyState } from "./EmptyState";

interface ActionRequiredCardProps {
  items: ActionItemData[];
  onActionClick: (item: ActionItemData) => void;
}

export function ActionRequiredCard({ items, onActionClick }: ActionRequiredCardProps) {
  const [showAll, setShowAll] = useState(false);
  const pendingItems = items.filter(item => item.status === "pending");
  
  const displayedItems = showAll ? pendingItems : pendingItems.slice(0, 4);

  return (
    <Card className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900">Action Required</h3>
        {pendingItems.length > 4 && (
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-sm font-semibold text-teal-600 hover:text-teal-700 transition-colors"
          >
            {showAll ? "View Less" : "View All"}
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pr-1 -mr-1">
        {pendingItems.length === 0 ? (
          <EmptyState 
            title="All caught up" 
            description="No pending actions required at the moment." 
          />
        ) : (
          displayedItems.map(item => (
            <ActionItem 
              key={item.id} 
              item={item} 
              onActionClick={onActionClick} 
            />
          ))
        )}
      </div>
    </Card>
  );
}
