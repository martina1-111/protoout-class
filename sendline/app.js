'use strict';

const line = require('@line/bot-sdk');

const config = {
    channelSecret: '8987799a14893e75aa68656fa79f1086',
    channelAccessToken: 'N9l/DfM76rMtC7eApOhHNtTLHAsHn6uoezbFoVonyCfP3q/sv2//5mJbUJJd4BVVGZ4m5jqgXJ/w78Nx/T87srgTrc85hGxKDhLjT6wHqhLWXntFmLGRa2PFGUbmpM0q38cQho25poAlRcyOCwqsNAdB04t89/1O/w1cDnyilFU='
};
const client = new line.messagingApi.MessagingApiClient(config);

const main = async () => {

    const messages = [{
        type: 'text',
        text: 'いっせい送信です！'
    }];

    try {
        const res = await client.broadcast({ messages });
        console.log(res);
    } catch (error) {
        console.log(`エラー: ${error.statusMessage}`);
        console.log(error.originalError.response.data);
    }
}

main();