function completionTimeText(startTime) {
  const endTime = performance.now();
  const durationMs = Math.round(endTime - startTime);
  const durationSeconds = Math.floor(durationMs) / 1000;
  return (
    "Completed in " +
    durationMs +
    " milliseconds (" +
    durationSeconds.toFixed(3) +
    " seconds)"
  );
}

function ballClock(ballCount, minutes) {
  if (ballCount < 27 || ballCount > 127 || !Number.isInteger(ballCount)) {
    throw new Error("Ball count must be between 27 and 127");
  }
  const startTime = performance.now();
  const mainStorage = Array.from({ length: ballCount }, (_, i) => i + 1);
  const oneMinute = [];
  const fiveMinutes = [];
  const oneHour = [];

  const MAX_ONE_MINUTE = 4;
  const MAX_FIVE_MINUTES = 11;
  const MAX_ONE_HOUR = 11;

  let shouldContinue = true;
  let moveToFiveMinutes = false;
  let moveToOneHour = false;
  let elapsedMinutes = 0;
  let hoursCount = 0;

  while (shouldContinue) {
    const nextBall = mainStorage.shift();

    if (oneMinute.length < MAX_ONE_MINUTE) {
      oneMinute.push(nextBall);
    } else {
      while (oneMinute.length) {
        mainStorage.push(oneMinute.pop());
      }
      moveToFiveMinutes = true;
    }

    if (moveToFiveMinutes) {
      if (fiveMinutes.length < MAX_FIVE_MINUTES) {
        fiveMinutes.push(nextBall);
        moveToFiveMinutes = false;
      } else {
        while (fiveMinutes.length) {
          mainStorage.push(fiveMinutes.pop());
        }
        moveToOneHour = true;
        hoursCount++;
        moveToFiveMinutes = false;
      }
    }

    if (moveToOneHour) {
      if (oneHour.length < MAX_ONE_HOUR) {
        oneHour.push(nextBall);
        moveToOneHour = false;
      } else {
        while (oneHour.length) {
          mainStorage.push(oneHour.pop());
        }
        mainStorage.push(nextBall);
        moveToOneHour = false;
      }
    }

    elapsedMinutes++;
    if (minutes) {
      if (elapsedMinutes >= minutes) {
        shouldContinue = false;

        return (
          JSON.stringify({
            Min: oneMinute,
            FiveMin: fiveMinutes,
            Hour: oneHour,
            Main: mainStorage,
          }) +
          "\n" +
          completionTimeText(startTime)
        );
      }
    } else if (
      mainStorage.every((ball, index) => ball === index + 1) &&
      mainStorage.length === ballCount
    ) {
      const days = Math.floor(hoursCount / 24);
      return (
        ballCount +
        " balls cycle after " +
        days +
        " days." +
        "\n" +
        completionTimeText(startTime)
      );
    }
  }
}

const [balls, mins] = process.argv.slice(2).map(Number);
try {
  console.log(ballClock(balls, mins));
} catch (err) {
  console.error("Error: " + err.message);
}
