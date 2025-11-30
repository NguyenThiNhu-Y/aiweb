'use client';

import { useAuth } from '@/components/auth/AuthProvider';
import { Branding } from '@/components/branding';
import { ChatNewDialog } from '@/components/chat/chat-new-dialog';
import { ChatsHistory } from '@/components/chat/chats-history';
import { type NavGroup, SiteNav } from '@/components/site-nav';
import { Sidebar, SidebarContent, SidebarHeader } from '@/components/ui/sidebar';
import { useHref } from '@/components/use-href';
import { HomeIcon, MessagesSquareIcon } from 'lucide-react';
import Link from 'next/link';

export function SiteSidebar () {
  return (
    <Sidebar>
      <SidebarHeader>
        <Branding/>
      </SidebarHeader>
      <SidebarContent>
        <NavContent />
      </SidebarContent>
    </Sidebar>
  );
}

function NavContent () {
  const href = useHref();
  const auth = useAuth();
  const user = auth.me;
  const isLoggedIn = !!user; // TODO: wait for server

  const disableIfNotAuthenticated = !isLoggedIn ? <><Link className="font-semibold underline" href={`/auth/login?callbackUrl=${encodeURIComponent(href)}`}>Login</Link> to continue</> : false;

  const groups: NavGroup[] = [
    {
      items: [
        { custom: true, key: 'new-chat', children: <ChatNewDialog /> },
        { href: '/', title: 'Home', icon: HomeIcon, exact: true },
        { href: '/c', title: 'Conversations', exact: true, icon: MessagesSquareIcon, disabled: disableIfNotAuthenticated },
        { custom: true, key: 'history', children: <ChatsHistory /> },
      ],
    },
  ];

  return (
    <SiteNav groups={groups} />
  );
}






