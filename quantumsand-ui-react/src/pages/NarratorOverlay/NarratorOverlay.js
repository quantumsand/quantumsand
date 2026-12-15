import React, { Component, useState, useEffect } from 'react';
import Ticker from 'react-ticker';
import Emoji from "react-emoji-render";

import "./NarratorOverlay.css";

function rand(min, max) {
  var offset = min
  var range = (max - min) + 1
  var randomNumber = Math.floor(Math.random() * range) + offset
  return randomNumber
}

function MyEmojiRenderer({ children, ...rest }) {
  const options = {
    baseUrl: "/emoji/twemoji/",
    size: "",
    protocol: "",
    ext: "svg",
  };

  return <Emoji options={options} {...rest} />;
}

const quotes = [
  'Empty for now',
]

const images = ["/wallpaper/beach.jpg",
                "/wallpaper/forest.jpg",
                "/wallpaper/rain.jpg",
                "/wallpaper/snow.jpg",
                "/wallpaper/colours.jpg"]

const localeStyle = {
  en_GB: {
    color: "#a6b1e1",
    fontFamily: "Noto Sans",
    fontSize: "34px"
  },
  ja_JP: {
    color: "#a6b1e1",
    fontFamily: "Noto Sans JP",
    fontSize: "34px"
  },
  ar_SA: {
    color: "#a6b1e1",
    fontFamily: "Scheherazade",
    fontSize: "34px"
  }
}

const narrators = {
  locales: {
    en_GB: "Andrew James Potter",
    ja_JP: "アンドリュー・ポッター",
    ar_SA: "يوسف عبد العليم بوتر"
  },
  emojis: "🏴󠁧󠁢󠁳󠁣󠁴󠁿🏴󠁧󠁢󠁥󠁮󠁧󠁿🇨🇦",
  separator: " | ",
  tickerStyle: {
    color: "#ddf3f5",
    backgroundColor: "#FFFF00",
    fontSize: "34px",
    fontFamily: "Noto Sans"
  }
}

const ImageFromApi = () => {
  const [color] = useState(getRandomPastelColor())
  const [image, setImage] = useState('')
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    getImageFromApi().then(image => {
      setImage(images[image])
      const img = new Image()
      img.onload = () => {
        setLoaded(true)
      }
      img.src = images[image]
    })
  }, [])

  return (
    <div
      style={{
        width: '10vw',
        height: '80px',
        objectFit: 'contain',
        background: color
      }}
    >
      <img
        src={image}
        className={loaded ? "loaded" : ""}
        style={{ height: '80px' }}
        alt=""
      />
    </div>
  )
}

function getRandomColor() {
  var letters = '0123456789ABCDEF';
  var color = '#';
  for (var i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

/*
  https://medium.com/@robin.nong/randomly-generate-pastel-colours-with-javascript-part-1-7fb3ea9bbb4f
*/

function getRandomPastelColor() {
  const hue = Math.floor(Math.random() * 360);
  const randomColor = `hsl(${hue}, 70%, 80%)`;
  return randomColor;
}

function apiCall() {
  const number = rand(0, images.length - 1)
  console.log(`Random number: ${number}`);
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(number)
    }, 500)
  })
}

const getImageFromApi = async (index) => {
  const img = await apiCall()
  return img
}

export default function NarratorOverlay({ }) {
  return (
    <div className="narratorOverlay" style={{border: "5px solid black"}}>
      {/* <Ticker
        offset="50%"
        move={true}
        onFinish={() => console.log("Finish!")}
      >
        {(index) => (
          <h1>{quotes[rand(0, quotes.length - 1)]}</h1>
        )}
      </Ticker> */}
      <Ticker
        offset="25%"
        speed={7}
        move={true}
        height={80}
      >
        {({ index }) => index === 0
          ? <h2 style={{ width: '25vw', padding: '10px' }}>Images feed</h2>
          : <ImageFromApi />
        }
      </Ticker>
      <Ticker
        offset="run-in"
        speed={10}
        move={true}
      >
        {({ index }) => index === 0
          ? <h1>Loading... </h1>
          : [<h1 key="name" style={narrators.tickerStyle}>
              <span key="japanese" style={localeStyle.ja_JP}>{narrators.locales.ja_JP}</span>
              {narrators.separator}
              <span key="english" style={localeStyle.en_GB}><MyEmojiRenderer text={narrators.emojis} /> {narrators.locales.en_GB} <MyEmojiRenderer text={narrators.emojis} /></span>
              {narrators.separator}
              <span key="arabic" style={localeStyle.ar_SA}>{narrators.locales.ar_SA}</span>
              {narrators.separator}
            </h1>]
        }
      </Ticker>
    </div>
  )
}
