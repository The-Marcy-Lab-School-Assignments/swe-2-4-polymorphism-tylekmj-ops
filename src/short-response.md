# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Examine this code:

```js
class Shape {
  constructor(type) {
    this.type = type;
  }
  getArea() {
    return 0;
  }
}

class Circle extends Shape {
  constructor(radius) {
    super("circle");
    this.radius = radius;
  }
  getArea() {
    return Math.PI * this.radius ** 2;
  }
}

class Square extends Shape {
  constructor(side) {
    super("square");
    this.side = side;
  }
  getArea() {
    return this.side ** 2;
  }
}

const shapes = [new Circle(5), new Square(4), new Circle(3)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.getArea(), 0);
```

Explain how this code demonstrates **polymorphism**. Why can we call `getArea()` on each shape without checking what type of shape it is?

## Response 1

---

This code demonstrates **polymorphism** because the same **method** `getArea()` is being implemented differently depending on which **class** is using it.

- If we call `getArea()` using the `shape` class then 0 will just be returned

- If we call `getArea()` using the `circle` class then the radius will get multiplied by itself than multiplied by pi (3.14...) and return the result

- If we call `getArea()` using the `square` class then it'll just return the side size multiplied by itself

We can call on `getArea()` without knowing what type of shape it is because the type **property** inside of shape doesn't need to be used at all, `getArea()` only requires properties of the class its being called from instead of the class its being derived from. `getArea()` only needs radius in the `circle` class or the side in the `square` class so the type property from shape isn't needed.

## Prompt 2

Look at this code:

```js
class Media {
  constructor(title) {
    this.title = title;
  }
  play() {
    return `Playing media: ${this.title}`;
  }
}

class Song {
  constructor(title, artist) {
    this.title = title;
    this.artist = artist;
  }
  playSong() {
    return `♪ Playing "${this.title}" by ${this.artist}`;
  }
}

class Podcast {
  constructor(title, host) {
    this.title = title;
    this.host = host;
  }
  playPodcast() {
    return `🎙️ Playing podcast "${this.title}" hosted by ${this.host}`;
  }
}

const playlist = [
  new Song("Thriller", "Michael Jackson"),
  new Podcast("CodeNewbie", "Saron Yitbarek"),
  new Media("voice-memo.mp3"),
];

playlist.forEach((item) => {
  if (item instanceof Song) {
    console.log(item.playSong());
  } else if (item instanceof Podcast) {
    console.log(item.playPodcast());
  } else {
    console.log(item.play());
  }
});
```

This code works, but it has some problems. Answer the following:

1. Rewrite the `Song` and `Podcast` classes to use inheritance and polymorphism. What changes would you make?
2. After your changes, rewrite the `playlist.forEach()` loop. How does polymorphism simplify this code?
3. Explain what would happen if you wanted to add a new `Video` class. Compare how much work it would take with the original code versus your improved version.

## Response 2

In order to make song and podcast classes use polymorphism I'd rename the `playSong` and `podcast` functions to just use the `play()` function inside of the Media class. In order to use inheritance all you'd have to do is make both `Song` and `Podcast` classes subclasses of Media by using the **extends** keyword then using the **super** keyword to allow `Song` and `Podcast` to use the Media title property.

Now that we used polymorphism to simplify the methods to just `play()` we can just remove the **conditions** inside of the `foreach()` method, simplifying it to 1 line of code `playlist.forEach(item => console.log(item.play()))`

Using both inheritance and polymorphism now all i'd have to do to add a `Video` class is just is use the class keyword to create video, add a constructor and extend it off `Media`, create a **constructor** using `Media` title property, add the play method and add the `video` class to the playlist **array**. If you didn't have to do polymorphism and inheritance then the video class would require its own title property and method which'll create more lines in the `foreach()`.
