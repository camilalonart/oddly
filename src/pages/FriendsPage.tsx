import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, Plus, UserPlus, Users } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { copyToClipboard } from '../lib/share';
import {
  addFriendByCode,
  createGroup,
  getOrCreateProfile,
  listFriends,
  listGroups,
} from '../services/gameService';
import type { FriendRecord, GroupRecord, UserProfile } from '../types/game';

export function FriendsPage() {
  const { t, interfaceLocale, contentLocale } = useI18n();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [friends, setFriends] = useState<FriendRecord[]>(() => listFriends());
  const [groups, setGroups] = useState<GroupRecord[]>(() => listGroups());
  const [codeInput, setCodeInput] = useState('');
  const [groupInput, setGroupInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getOrCreateProfile(interfaceLocale, contentLocale).then(setProfile);
  }, [interfaceLocale, contentLocale]);

  const handleCopyCode = async () => {
    if (!profile) return;
    if (await copyToClipboard(profile.inviteCode)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleAddFriend = (e: FormEvent) => {
    e.preventDefault();
    if (codeInput.trim().length < 4) {
      setFeedback(t.friends.invalidCode);
      return;
    }
    addFriendByCode(codeInput);
    setFriends(listFriends());
    setCodeInput('');
    setFeedback(t.friends.addedMessage);
  };

  const handleCreateGroup = (e: FormEvent) => {
    e.preventDefault();
    if (!groupInput.trim()) return;
    createGroup(groupInput);
    setGroups(listGroups());
    setGroupInput('');
  };

  return (
    <div className="space-y-6">
      <header className="space-y-1.5">
        <div className="flex items-center gap-2 text-skycraft-600">
          <Users className="w-5 h-5" aria-hidden="true" />
          <span className="text-xs font-extrabold uppercase tracking-wider">{t.nav.friends}</span>
        </div>
        <h1 className="text-3xl font-bold text-clay-900">{t.friends.title}</h1>
        <p className="text-sm font-semibold text-clay-600">{t.friends.subtitle}</p>
      </header>

      {/* Invite Code Card */}
      <section className="clay-card p-5 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-r from-skycraft-100/70 to-cream-50">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-clay-500">
            {t.friends.yourCodeLabel}
          </p>
          <p className="font-mono text-2xl font-extrabold text-clay-900 mt-0.5">
            {profile?.inviteCode ?? '—'}
          </p>
        </div>
        <button type="button" onClick={handleCopyCode} className="clay-btn-secondary px-4 py-2.5 text-sm">
          {copied ? <Check className="w-4 h-4 text-moss-600" /> : <Copy className="w-4 h-4" />}
          {copied ? t.common.copied : t.common.copy}
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Friends Column */}
        <section className="clay-card p-5 space-y-4">
          <h2 className="text-xl font-bold text-clay-900">{t.friends.addFriendTitle}</h2>
          <form onSubmit={handleAddFriend} className="flex gap-2">
            <input
              type="text"
              value={codeInput}
              onChange={(e) => {
                setCodeInput(e.target.value);
                setFeedback(null);
              }}
              placeholder={t.friends.codePlaceholder}
              className="flex-1 min-w-0 rounded-pebble border-2 border-cream-300 bg-white px-3.5 py-2.5 text-sm font-bold text-clay-900 focus:border-moss-500 focus:outline-none"
            />
            <button type="submit" className="clay-btn-primary px-4 py-2.5 text-sm shrink-0">
              <UserPlus className="w-4 h-4" aria-hidden="true" />
              {t.friends.addButton}
            </button>
          </form>
          {feedback && <p className="text-xs font-bold text-moss-700">{feedback}</p>}

          <div className="pt-2 space-y-2">
            <h3 className="text-sm font-extrabold text-clay-500 uppercase tracking-wider">
              {t.friends.friendsListTitle}
            </h3>
            {friends.length === 0 ? (
              <p className="text-sm font-medium text-clay-500 py-3">{t.friends.emptyFriends}</p>
            ) : (
              <ul className="divide-y divide-cream-200">
                {friends.map((f) => (
                  <li key={f.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-clay-900">{f.username}</p>
                      <p className="text-xs font-semibold text-clay-500">
                        {t.home.streakLabel}: {t.home.daysCount(f.streak)}
                      </p>
                    </div>
                    <span className="font-display text-lg font-bold text-clay-800">
                      {f.lastDailyScore ?? '—'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Groups Column */}
        <section className="clay-card p-5 space-y-4">
          <h2 className="text-xl font-bold text-clay-900">{t.friends.createGroupTitle}</h2>
          <form onSubmit={handleCreateGroup} className="flex gap-2">
            <input
              type="text"
              value={groupInput}
              onChange={(e) => setGroupInput(e.target.value)}
              placeholder={t.friends.groupNamePlaceholder}
              className="flex-1 min-w-0 rounded-pebble border-2 border-cream-300 bg-white px-3.5 py-2.5 text-sm font-bold text-clay-900 focus:border-moss-500 focus:outline-none"
            />
            <button type="submit" className="clay-btn-accent px-4 py-2.5 text-sm shrink-0">
              <Plus className="w-4 h-4" aria-hidden="true" />
              {t.friends.createGroupButton}
            </button>
          </form>

          <div className="pt-2 space-y-2">
            <h3 className="text-sm font-extrabold text-clay-500 uppercase tracking-wider">
              {t.friends.groupsTitle}
            </h3>
            {groups.length === 0 ? (
              <p className="text-sm font-medium text-clay-500 py-3">{t.friends.emptyGroups}</p>
            ) : (
              <ul className="divide-y divide-cream-200">
                {groups.map((g) => (
                  <li key={g.id} className="py-2.5 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-bold text-clay-900">{g.name}</p>
                      <p className="text-xs font-mono font-semibold text-clay-500">
                        {g.inviteCode} · {t.friends.membersCount(g.memberCount)}
                      </p>
                    </div>
                    <span className="clay-chip">{t.friends.rankLabel(g.rankPosition)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </div>

      {profile?.isGuest && (
        <p className="text-xs font-semibold text-clay-500 text-center">{t.friends.guestNotice}</p>
      )}
    </div>
  );
}
