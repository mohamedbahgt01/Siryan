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
    <Card className="flex h-full flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black text-[var(--text-primary)]">Action Required</h3>
        {pendingItems.length > 4 && (
          <button 
            onClick={() => setShowAll(!showAll)}
            className="text-sm font-black text-[var(--accent)] transition-colors hover:underline"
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
