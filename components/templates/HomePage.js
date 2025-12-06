import React from 'react'
import styles from "./HomePage.module.css"
import Banner from '../modules/Banner';
import Attributes from '../modules/Attributes';
import { DecodeError } from 'next/dist/shared/lib/utils';
import Definition from '../modules/Definition';
import Companies from '../modules/Copmpanies';
import Instruction from '../modules/Instruction';
import Guide from '../modules/Guide';
import Restrictions from '../modules/Restrictions';
const HomePage = () => {
  return (
    <div className={styles.container}>
<Banner/>
<Attributes/>
<Definition/>
<Companies/>
<Instruction/>
<Guide/>
<Restrictions/>
    </div>
  )
}

export default HomePage
