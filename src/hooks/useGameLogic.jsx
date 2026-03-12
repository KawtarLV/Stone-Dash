export const createStone = () => ({
    position: 0,
    speed: Math.random() * 5 + 2,
  });
  
  export const checkCollision = (stones, position) => {
    return stones.some(stone => {
      return (
        position >= stone.position - 20 &&
        position <= stone.position + 20
      );
    });
  };
  