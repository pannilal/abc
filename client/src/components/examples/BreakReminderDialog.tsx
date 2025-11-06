import BreakReminderDialog from '../BreakReminderDialog';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function BreakReminderDialogExample() {
  const [open, setOpen] = useState(true);
  
  return (
    <div className="p-4">
      <Button onClick={() => setOpen(true)}>Show Break Reminder</Button>
      <BreakReminderDialog open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
