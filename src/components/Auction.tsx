import { useEffect, useState } from 'react';
import { T, type Text } from '../i18n';

const LENGTH = 15; // seconds
const START = 19000;

type Bid = { who: 'you' | 'Aina' | 'Jason' | 'Mei'; amount: number };
type Game = { phase: 'idle' | 'live' | 'over'; bids: Bid[] }; // newest bid first

const NEW_GAME: Game = {
  phase: 'idle',
  bids: [
    { who: 'Aina', amount: START },
    { who: 'Jason', amount: START - 100 },
    { who: 'Mei', amount: START - 250 },
  ],
};

const money = (n: number) => '$' + n.toLocaleString('en-US');

function raise(game: Game, who: Bid['who'], step: number): Game {
  if (game.phase === 'over') return game; // too late, the clock just ran out
  return { phase: 'live', bids: [{ who, amount: game.bids[0].amount + step }, ...game.bids].slice(0, 3) };
}

function describe(phase: Game['phase'], youLead: boolean): { status: Text; button: Text } {
  if (phase === 'over') {
    return {
      status: youLead
        ? { en: 'Sold! The watch is yours.', zh: '成交！手表是你的了。' }
        : { en: 'Aina got it this time.', zh: '这次被 Aina 拿走了。' },
      button: { en: 'Play again', zh: '再玩一次' },
    };
  }
  if (youLead) {
    return {
      status: { en: 'You’re in the lead', zh: '目前你领先' },
      button: { en: 'Waiting for Aina…', zh: '等 Aina 出价…' },
    };
  }
  return {
    status: phase === 'idle'
      ? { en: 'Outbid Aina to start the clock', zh: '出价超过 Aina，开始倒计时' }
      : { en: 'Aina outbid you', zh: 'Aina 出价比你高' },
    button: { en: 'Bid $100 more', zh: '加价 $100' },
  };
}

/** Mini auction in the hero: the visitor against a script. */
export default function Auction() {
  const [game, setGame] = useState(NEW_GAME);
  const [left, setLeft] = useState(LENGTH);
  const { phase, bids } = game;
  const youLead = bids[0].who === 'you';
  const waiting = phase === 'live' && youLead;
  const { status, button } = describe(phase, youLead);

  // The clock runs from the first bid until it reaches zero.
  useEffect(() => {
    if (phase !== 'live') return;
    const endsAt = Date.now() + LENGTH * 1000;
    const timer = setInterval(() => {
      const seconds = Math.max(0, (endsAt - Date.now()) / 1000);
      setLeft(seconds);
      if (seconds === 0) setGame((now) => ({ ...now, phase: 'over' }));
    }, 100);
    return () => clearInterval(timer);
  }, [phase]);

  // Aina answers every bid, unless the clock runs out first.
  useEffect(() => {
    if (!waiting) return;
    const timer = setTimeout(() => {
      setGame((now) => raise(now, 'Aina', 50 + 50 * Math.floor(Math.random() * 3)));
    }, 900 + Math.random() * 2200);
    return () => clearTimeout(timer);
  }, [waiting]);

  function press() {
    if (phase === 'over') {
      setGame(NEW_GAME);
      setLeft(LENGTH);
    } else if (!youLead) {
      setGame((now) => raise(now, 'you', 100));
    }
  }

  return (
    <div className="auction" id="auction">
      <div className="auction-head">
        <strong><T en="Vintage watch, 1965" zh="1965 年古董手表" /></strong>
        <span className="secs"><b id="secs">{Math.ceil(left)}</b>s</span>
      </div>
      <div className="track"><i id="track" style={{ transform: `scaleX(${left / LENGTH})` }} /></div>
      {/* A new key restarts the bump animation on every bid. */}
      <p key={bids[0].amount} className={phase === 'idle' ? 'price' : 'price bump'} id="price">{money(bids[0].amount)}</p>
      <p className="status" id="status" aria-live="polite"><T {...status} /></p>
      <button className="btn" id="bid" type="button" disabled={waiting} onClick={press}><T {...button} /></button>
      <ol id="bids">
        {bids.map(({ who, amount }) => (
          <li key={amount}>
            <span>{who === 'you' ? <T en="You" zh="你" /> : who}</span>
            <span>{money(amount)}</span>
          </li>
        ))}
      </ol>
      <p className="note">
        <T
          en="A tiny version of my Bidding App. You’re up against a script called Aina."
          zh="这是我 Bidding App 的迷你版，对手 Aina 是一段程序。"
        />
      </p>
    </div>
  );
}
