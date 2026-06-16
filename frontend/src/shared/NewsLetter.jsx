
import './newsletter.css'
import { useState } from 'react';
import { Container,Row,Col } from 'reactstrap'
import maleTourist from '../assets/images/male-tourist.png'
const NewsLetter = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      return alert('Please enter your email to subscribe.');
    }

    setEmail('');
    alert('Thank you for subscribing!');
  };

  return <>
   <section className='newsletter'>
  <Container className='newsletter'>
    <Row>
      <Col lg='6'>
        <div className="newsletter__content">
          <h2>
            Subscribe Now to get useful travelling information.
          </h2>
          <form className="newsletter__input" onSubmit={handleSubscribe}>
            <input
              type="email"
              placeholder='Enter your Email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type='submit' className='btn newsletter__btn'>Subscribe</button>
          </form>
          <p>
            Get the latest travel tips, exclusive offers, and destination guides
            delivered straight to your inbox.
          </p>
        </div>
      </Col>

      <Col lg='6'>
        <div className="newsletter__img">
          <img src={maleTourist} alt="" />
        </div>
      </Col>
    </Row>
  </Container>
</section>

    </>
  
}

export default NewsLetter