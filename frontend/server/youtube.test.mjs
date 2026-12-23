import {test} from 'node:test';
import assert from 'node:assert/strict';
import {youtubeVideoId} from '../src/user/features/youtube.ts';
test('feature cards detect supported YouTube videos without treating unrelated sites as videos',()=>{
 for(const link of ['https://youtu.be/AbCdEf12345','https://www.youtube.com/watch?v=AbCdEf12345&t=20','https://m.youtube.com/shorts/AbCdEf12345','https://www.youtube.com/live/AbCdEf12345']){
  assert.equal(youtubeVideoId(link),'AbCdEf12345');
 }
 assert.equal(youtubeVideoId('https://example.com/watch?v=AbCdEf12345'),null);
 assert.equal(youtubeVideoId('https://youtube.com/@APUCLCS'),null);
});
