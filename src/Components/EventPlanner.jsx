import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>
            <section className="description">
                <p>
                    Plan your events effortlessly with our comprehensive event 
                    planning tools. From weddings to corporate events, we provide 
                    everything you need to make your event a success.

                </p>
                <button  className="get-started-button">Get Started</button>
            </section>
            <section className="events_categories">
                <ul>
                    <h2>Business & Professional</h2>
                    <li>Corporate Events</li>
                    <li>Conferences</li>
                    <li>Seminars</li>
                    <li>Workshops</li>
                </ul>
                <ul>
                    <h2>Social & Personal</h2>
                    <li>Weddings</li>
                    <li>Birthday Parties</li>
                    <li>Anniversaries</li>
                    <li>Graduation Ceremonies</li>
                </ul>
                <ul>
                    <h2>Community Events</h2>
                    <li>Concerts</li>
                    <li>Parties</li>
                    <li>Games</li>
                    <li>Excursions</li>
                </ul>
            </section>
            <section className="features">
                <h2>Features</h2>
                <ul>
                    <li>Event Scheduling</li>
                    <li>Budget Management</li>
                    <li>Guest List Management</li>
                    <li>Vendor Coordination</li>
                </ul>
            </section>
            <section className="testimonials">
                <h2>Testimonials</h2>
                <div className="testimonial">
                    <p>"Event Planner made organizing my wedding a breeze! Highly recommend."</p>
                    <p>- Sarah L.</p>
                </div>
                <div className="testimonial">
                    <p>"The corporate event I planned using this tool was a huge success. Thank you!"</p>
                    <p>- John D.</p>
                </div>
                <div className="testimonial">
                    <p>"I love how easy it is to manage my guest list and budget with Event Planner."</p>
                    <p>- Emily R.</p>
                </div>
            </section>
            <section className="contact">
                <h2>Contact Us</h2>
                <form>
                    <input placeholder="Your Name" />
                    <input  placeholder="Your Email"  />
                    <textarea placeholder="Your Message" ></textarea>
                    <button className="submit-button">Send Message</button>
                </form>
            </section>

        </div>

    );
};

export default EventPlanner;
