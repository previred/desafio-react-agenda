/**
 * Types for the ConnectedUserForm component
 * @module application/types/UserFormTypes
 */
import { User } from '../../domain/models/User';

/**
 * Props for the component that connects the form to the app state
 * @typedef {Object} ConnectedUserFormProps
 * @property {boolean} visible - Whether the drawer is visible
 * @property {Function} onClose - Called when closing the drawer
 * @property {number|string|null} [userId] - Editing user id or null for create
 * @property {Function} [onSaved] - Optional callback invoked after save
 */
export type ConnectedUserFormProps = {
  visible: boolean;
  onClose: () => void;
  userId?: number | string | null;
  onSaved?: () => void;
};

/**
 * Props for the presentational user form
 * @typedef {Object} UserFormProps
 * @property {Partial<User>} [initialValues] - Initial values when editing
 * @property {Function} onSubmit - Submit handler (values -> void)
 * @property {Function} onCancel - Cancel handler
 * @property {boolean} [submitting] - Whether the form is submitting
 */
export type UserFormProps = {
  initialValues?: Partial<User>;
  onSubmit: (values: User) => void;
  onCancel: () => void;
  submitting?: boolean;
};


