import { Col, Card, Image, ListGroup } from 'react-bootstrap';

type Profile = {
  picture: string;
  firstName: string;
  lastName: string;
  title: string;
  bio: string;
  interests: string[];
};

const ProfileCard = ({ profile }: { profile: Profile }) => (
  <Col>
    <Card>
      <Card.Header>
        <Image src={profile.picture} width={75} />
        <Card.Title>
          {profile.firstName}
          {' '}
          {profile.lastName}
        </Card.Title>
        <Card.Subtitle>{profile.title}</Card.Subtitle>
      </Card.Header>
      <Card.Body>
        <Card.Text>{profile.bio}</Card.Text>
        <ListGroup variant="flush">
          {profile.interests.map((interest: string) => (
            <ListGroup.Item key={interest}>{interest}</ListGroup.Item>
          ))}
        </ListGroup>
      </Card.Body>
    </Card>
  </Col>
);

export default ProfileCard;
