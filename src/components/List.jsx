import React, { Component } from 'react';

class List extends Component {
    render() {
        return (
            <ul className="produce-list">
                {this.props.items.map((item) => (
                    <li key={item.name}>
                        <span>{item.name}</span>
                        <span className="tag">{item.type}</span>
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;
