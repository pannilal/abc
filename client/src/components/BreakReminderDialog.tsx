import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Coffee } from 'lucide-react';

interface BreakReminderDialogProps {
  open: boolean;
  onClose: () => void;
}

export default function BreakReminderDialog({ open, onClose }: BreakReminderDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Coffee className="w-8 h-8 text-primary" />
            </div>
          </div>
          <DialogTitle className="text-center text-xl">Time for a Break!</DialogTitle>
          <DialogDescription className="text-center text-base pt-2">
            You've been studying for 50 minutes. Take a 5-minute healthy break to recharge your mind.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-2 pt-4">
          <Button
            onClick={onClose}
            className="w-full"
            data-testid="button-start-break"
          >
            Start Break
          </Button>
          <Button
            onClick={onClose}
            variant="outline"
            className="w-full"
            data-testid="button-continue-studying"
          >
            Continue Studying
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
