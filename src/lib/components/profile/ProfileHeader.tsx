import { CalendarDays, MapPin } from 'lucide-react';
import { DateTime } from 'luxon';

import type { TotalCreations } from '@/user/types/totalCreations';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

type ProfileHeaderProps = {
  userProfile: {
    firstName: string | null;
    lastName: string | null;
    username: string | null;
    bio: string | null;
    country: string | null;
    createdAt: Date;
  };
  totalCreations: TotalCreations;
};

export function ProfileHeader({ userProfile, totalCreations }: ProfileHeaderProps) {
  const initials = `${userProfile.firstName?.[0] || ''}${userProfile.lastName?.[0] || ''}`.toUpperCase() || 'U';
  const memberSince = DateTime.fromJSDate(userProfile.createdAt).toLocaleString({
    year: 'numeric',
    month: 'long',
  });

  return (
    <div className="w-full shrink-0 lg:w-80">
      <Card className="sticky top-8">
        <div className="p-6 text-center">
          <Avatar className="mx-auto mb-4 h-24 w-24 border-2 border-black dark:border-white">
            <AvatarFallback className="bg-primary/10 text-2xl">{initials}</AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-bold">
            {userProfile.firstName} {userProfile.lastName}
          </h2>
          <p className="text-muted-foreground">@{userProfile.username}</p>

          {userProfile.bio && <p className="text-muted-foreground mt-4 text-sm">{userProfile.bio}</p>}

          <div className="mt-6 space-y-3 text-left">
            {userProfile.country && (
              <div className="flex items-center">
                <MapPin className="text-muted-foreground mr-2 h-4 w-4" />
                <span className="text-sm">{userProfile.country}</span>
              </div>
            )}
            <div className="flex items-center">
              <CalendarDays className="text-muted-foreground mr-2 h-4 w-4" />
              <span className="text-sm">Member since {memberSince}</span>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">{totalCreations.notes}</p>
              <p className="text-muted-foreground text-sm">Notes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold">{totalCreations.flashcards}</p>
              <p className="text-muted-foreground text-sm">Flashcards</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
