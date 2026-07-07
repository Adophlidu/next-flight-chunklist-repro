import dynamic from 'next/dynamic';

import { Widget01 } from '../components/Widget01';
import { Widget02 } from '../components/Widget02';
import { Widget03 } from '../components/Widget03';
import { Widget04 } from '../components/Widget04';
import { Widget05 } from '../components/Widget05';
import { Widget06 } from '../components/Widget06';
import { Widget07 } from '../components/Widget07';
import { Widget08 } from '../components/Widget08';
import { Widget09 } from '../components/Widget09';
import { Widget10 } from '../components/Widget10';
import { Widget11 } from '../components/Widget11';
import { Widget12 } from '../components/Widget12';
import { Widget13 } from '../components/Widget13';
import { Widget14 } from '../components/Widget14';
import { Widget15 } from '../components/Widget15';
import { Widget16 } from '../components/Widget16';
import { Widget17 } from '../components/Widget17';
import { Widget18 } from '../components/Widget18';
import { Widget19 } from '../components/Widget19';
import { Widget20 } from '../components/Widget20';
import { Widget21 } from '../components/Widget21';
import { Widget22 } from '../components/Widget22';
import { Widget23 } from '../components/Widget23';
import { Widget24 } from '../components/Widget24';
import { Widget25 } from '../components/Widget25';
import { Widget26 } from '../components/Widget26';
import { Widget27 } from '../components/Widget27';
import { Widget28 } from '../components/Widget28';
import { Widget29 } from '../components/Widget29';
import { Widget30 } from '../components/Widget30';

const LazyPanel1 = dynamic(() => import('../components/LazyPanel1'));
const LazyPanel2 = dynamic(() => import('../components/LazyPanel2'));
const LazyPanel3 = dynamic(() => import('../components/LazyPanel3'));

export default function Home() {
    return (
        <main>
            <h1>Flight chunk-list duplication repro</h1>
            <Widget01 />
            <Widget02 />
            <Widget03 />
            <Widget04 />
            <Widget05 />
            <Widget06 />
            <Widget07 />
            <Widget08 />
            <Widget09 />
            <Widget10 />
            <Widget11 />
            <Widget12 />
            <Widget13 />
            <Widget14 />
            <Widget15 />
            <Widget16 />
            <Widget17 />
            <Widget18 />
            <Widget19 />
            <Widget20 />
            <Widget21 />
            <Widget22 />
            <Widget23 />
            <Widget24 />
            <Widget25 />
            <Widget26 />
            <Widget27 />
            <Widget28 />
            <Widget29 />
            <Widget30 />
            <LazyPanel1 />
            <LazyPanel2 />
            <LazyPanel3 />
        </main>
    );
}
