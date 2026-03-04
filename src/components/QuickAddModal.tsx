import { Modal } from './Modal';
import { TaskForm } from './TaskForm';
import { Priority } from '../lib/database.types';

interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (title: string, description: string, priority: Priority, dueDate: Date | null) => void;
  isLoading?: boolean;
}

export function QuickAddModal({ isOpen, onClose, onSubmit, isLoading }: QuickAddModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quick Add Task">
      <TaskForm
        onSubmit={onSubmit}
        onCancel={onClose}
        isLoading={isLoading}
      />
    </Modal>
  );
}
