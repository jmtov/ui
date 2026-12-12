import type { Component } from 'solid-js';

export interface EmptyStateAction {
  label: string;
  icon?: Component;
  onClick: () => void;
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: Component;
  action?: EmptyStateAction;
  compact?: boolean;
  class?: string;
}
