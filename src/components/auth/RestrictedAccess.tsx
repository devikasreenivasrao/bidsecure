'use client';

import { useStore } from '@/store/useStore';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Lock } from 'lucide-react';
import { useToast } from '@/store/useToast';

export function RestrictedAccess() {
  const { login } = useStore();
  const { addToast } = useToast();

  const switchToAdmin = () => {
    const success = login('admin@auc.com', 'admin123');
    if (success) {
      addToast({
        title: 'Role Switched',
        description: 'You are now viewing the platform as an Administrator.',
        type: 'success',
      });
      // A small delay or just rely on react reactivity
      window.location.reload();
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center p-4">
      <Card className="w-full max-w-md border-destructive/50 bg-destructive/5 shadow-sm">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/20 text-destructive">
            <Lock className="h-8 w-8" />
          </div>
          <CardTitle className="text-2xl font-bold text-destructive">Access Restricted</CardTitle>
          <CardDescription className="text-base mt-2">
            This dashboard is available to administrators only.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center pt-4">
          <p className="text-sm text-muted-foreground text-center mb-8">
            Your current role does not have the necessary permissions to view this secure area.
          </p>
          <Button onClick={switchToAdmin} variant="default" className="w-full sm:w-auto">
            Switch to Admin Demo Mode
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
