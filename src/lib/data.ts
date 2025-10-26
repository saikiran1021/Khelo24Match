import imageData from './placeholder-images.json';

interface Image {
  src: string;
  hint: string;
}

export interface Game {
  id: string;
  title: string;
  image: Image;
  isLive?: boolean;
}

export interface RecentWin {
  id: string;
  user: string;
  amount: string;
  game: string;
  avatar: Image;
  gameImage: Image;
}

const getImage = (id: string): Image => {
  const placeholder = imageData.placeholderImages.find(p => p.id === id);
  if (!placeholder) {
    return { src: 'https://picsum.photos/seed/error/300/200', hint: 'image notfound' };
  }
  return { src: placeholder.imageUrl, hint: placeholder.imageHint };
};

const allGames: Game[] = [
  { id: 'unlimited-blackjack', title: 'Unlimited Blackjack', image: getImage('unlimited-blackjack'), isLive: true },
  { id: 'royal-roulette', title: 'Royal Roulette', image: getImage('royal-roulette'), isLive: true },
  { id: '80-fruit-dash', title: '80 Fruit Dash', image: getImage('80-fruit-dash') },
  { id: 'crossfire-chicken', title: 'CrossFire Chicken x5000', image: getImage('crossfire-chicken') },
  { id: 'lucky-chicken-crossing', title: 'Lucky Chicken Crossing', image: getImage('lucky-chicken-crossing') },
  { id: 'royal-andar-bahar', title: 'Royal Andar Bahar', image: getImage('royal-andar-bahar'), isLive: true },
  { id: 'royal-teen-patti', title: 'Royal Bet on Teen Patti', image: getImage('royal-teen-patti') },
  { id: 'royal-ultimate-andar-bahar', title: 'Royal Ultimate Andar Bahar', image: getImage('royal-ultimate-andar-bahar') },
  { id: 'bounty-raid', title: 'Bounty Raid', image: getImage('bounty-raid') },
  { id: '9k-yeti', title: '9K Yeti', image: getImage('9k-yeti') },
  { id: 'fishin-frenzy', title: 'Fishin Frenzy', image: getImage('fishin-frenzy') },
  { id: 'avatars-gateway-guardians', title: 'Avatars: Gateway Guardians', image: getImage('avatars-gateway-guardians') },
  { id: 'sweet-success', title: 'Sweet Success', image: getImage('sweet-success') },
  { id: 'plinko', title: 'Plinko', image: getImage('plinko') },
  { id: 'dragon-tiger', title: 'Dragon Tiger', image: getImage('dragon-tiger'), isLive: true },
  { id: 'adventure-saga', title: 'Adventure Saga', image: getImage('adventure-saga') },
  { id: 'big-5-africa', title: 'Big 5 Africa', image: getImage('big-5-africa') },
  { id: 'fortune-genie', title: 'Fortune Genie', image: getImage('fortune-genie') },
  { id: 'fruity-reels', title: 'Fruity Reels', image: getImage('fruity-reels') },
  { id: 'golden-vegas', title: 'Golden Vegas', image: getImage('golden-vegas') },
  { id: 'mini-roulette', title: 'Mini Roulette', image: getImage('mini-roulette') },
  { id: 'wild-banditos', title: 'Wild Banditos', image: getImage('wild-banditos') },
  { id: 'sicbo', title: 'SicBo', image: getImage('sicbo') },
  { id: 'skyward', title: 'Skyward', image: getImage('skyward') },
  { id: 'winmatch-ez-roulette', title: 'Winmatch EZ Dealer Roulette', image: getImage('winmatch-ez-roulette'), isLive: true },
  { id: 'mines', title: 'Mines', image: getImage('mines') },
  { id: 'book-of-ra', title: 'Book of Ra', image: getImage('book-of-ra') },
  { id: 'mega-moolah', title: 'Mega Moolah', image: getImage('mega-moolah') },
  { id: 'starburst', title: 'Starburst', image: getImage('starburst') },
  { id: 'gonzos-quest', title: "Gonzo's Quest", image: getImage('gonzos-quest') },
  { id: 'blackjack-classic', title: 'Blackjack Classic', image: getImage('blackjack-classic') },
  { id: 'baccarat-live', title: 'Baccarat Live', image: getImage('baccarat-live'), isLive: true },
  { id: 'poker-texas-holdem', title: "Poker Texas Hold'em", image: getImage('poker-texas-holdem') },
  { id: 'aviator', title: 'Aviator', image: getImage('aviator') },
  { id: 'crash', title: 'Crash', image: getImage('crash') },
  { id: 'jetx', title: 'JetX', image: getImage('jetx') },
  { id: 'wheel-of-fortune', title: 'Wheel of Fortune', image: getImage('wheel-of-fortune') },
];

export const recommendedGames: Game[] = allGames.slice(0, 20);
export const otherGames: Game[] = allGames.slice(20);

export const recentWins: RecentWin[] = [
  { id: '1', user: 'MEH****11', amount: '24,682.67', game: '9K Yeti', avatar: getImage('avatar-1'), gameImage: getImage('9k-yeti') },
  { id: '2', user: 'RAJ****07', amount: '15,231.50', game: 'Royal Roulette', avatar: getImage('avatar-2'), gameImage: getImage('royal-roulette') },
  { id: '3', user: 'ANI****99', amount: '8,940.00', game: 'Dragon Tiger', avatar: getImage('avatar-3'), gameImage: getImage('dragon-tiger') },
  { id: '4', user: 'VIK****45', amount: '31,050.10', game: 'Starburst', avatar: getImage('avatar-4'), gameImage: getImage('starburst') },
];

export const heroData = {
  vivoLogo: getImage('vivo-logo'),
  heroBanner: getImage('hero-banner'),
  welcomeBonus: getImage('welcome-bonus'),
  affiliatePartnership: getImage('affiliate-partnership'),
  referralBonus: getImage('referral-bonus'),
};

export const splashImages: Image[] = [
    getImage('splash-1'),
    getImage('splash-2'),
    getImage('splash-3'),
    getImage('splash-4'),
];
