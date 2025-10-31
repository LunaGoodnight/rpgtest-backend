export interface Position {
  x: number;
  y: number;
}

export interface Player {
  id: string;
  userId: string;
  username: string;
  position: Position;
  avatar: {
    skinColor: string;
    hairStyle: string;
    hairColor: string;
    topClothing: string;
    bottomClothing: string;
    shoes: string;
    accessories: string[];
  };
}

export interface PlayerMovement {
  userId: string;
  position: Position;
}
