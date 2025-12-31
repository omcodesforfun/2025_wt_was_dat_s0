# Images Folder

Put your images here!

## Required Images:

1. **chessboard.jpg** (or .png)
   - Your chessboard image
   - Used in: Chess Troll section
   - Will show generated chessboard if not found

## Optional Images:

2. **sakshi.jpg** (or .png)
   - Sakshi's photo
   - For the Chess Troll modal
   - Currently using crown emoji

3. **bird.png**
   - Custom bird for Flappy Bird
   - Currently using yellow circle

4. **pipe.png**
   - Custom pipe for Flappy Bird
   - Currently using green rectangles

5. **troll.gif** or **troll.mp4**
   - Troll video/GIF for Flappy Bird game over
   - Currently using clown emoji

6. **vine-boom.mp3**
   - Sound effect for Flappy Bird
   - Optional

## How to Use:

Just drop your images here and the site will automatically find them!

Supported formats: .jpg, .jpeg, .png, .gif, .mp4, .mp3

## File Naming:

You can use different names - just update the code:
- In `ChessTroll.jsx` for chess images
- In `FlappyBird.jsx` for game assets

Example: If you name it `my-board.png`, change line 123 in ChessTroll.jsx:
```jsx
src="/images/my-board.png"
```
